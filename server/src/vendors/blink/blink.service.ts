import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  BlinkAuth,
  Blink,
  BlinkAuthLoginData,
  BlinkCamera,
  BlinkNetwork,
  BlinkSyncModule,
} from 'node-blink-security';
import * as fs from 'fs';

export type BlinkCameraSummary = {
  id: string;
  name: string;
  networkName: string;
  cameraId: number;
  networkId: number;
  armed: boolean;
  online: boolean;
  temperature: number;
  motionEnabled: boolean;
};

@Injectable()
export class BlinkService implements OnModuleInit {
  private blink: Blink;

  constructor(private readonly configService: ConfigService) {
    if (!this.configService.get<string>('BLINK_CREDENTIALS_FILE')) {
      throw new Error(
        'BLINK_CREDENTIALS_FILE must be set in environment variables',
      );
    }

    const credentialsFile = this.configService.get<string>(
      'BLINK_CREDENTIALS_FILE',
    );
    const credsData = fs.readFileSync(credentialsFile!, 'utf-8');

    const creds = JSON.parse(credsData) as BlinkAuthLoginData;

    const blinkAuth = new BlinkAuth(creds, true, () => {
      const loginAttributes = blinkAuth.getLoginAttributes();
      console.log('refreshed tokens', loginAttributes);

      const jsonString = JSON.stringify(loginAttributes, null, 2);
      fs.writeFile(credentialsFile!, jsonString, (err) => {
        if (err) {
          console.error('Error writing JSON file:', err);
        } else {
          console.log('JSON data successfully written to creds.json');
        }
      });
    });

    this.blink = new Blink(blinkAuth);
  }

  async onModuleInit() {
    console.log('blink initialization starting');
    await this.blink.setupSystem();
  }

  private getArmedStatus(networkId: number, networks: BlinkNetwork[]): boolean {
    const network = networks.find((n) => n.id === networkId);
    if (!network) {
      console.warn('Network not found for id', networkId);
      return false;
    }

    return network.armed;
  }

  private getOnlineStatus(
    networkId: number,
    syncModules: BlinkSyncModule[],
  ): boolean {
    const syncModule = syncModules.find((s) => s.network_id === networkId);
    if (!syncModule) {
      console.warn('Sync module not found for network id', networkId);
      return false;
    }

    return syncModule.status === 'online';
  }

  private getNetworkName(networkId: number, networks: BlinkNetwork[]): string {
    const network = networks.find((n) => n.id === networkId);
    return network ? network.name : '';
  }

  async getAll(): Promise<BlinkCameraSummary[]> {
    const summary = await this.blink.getSummary();

    return summary.cameras.map((camera: BlinkCamera) => {
      return {
        id: `${camera.network_id}-${camera.id.toString()}`, // build a unique id by combining network_id and camera id
        name: camera.name,
        networkName: this.getNetworkName(camera.network_id, summary.networks),
        cameraId: camera.id,
        networkId: camera.network_id,
        armed: this.getArmedStatus(camera.network_id, summary.networks),
        online: this.getOnlineStatus(camera.network_id, summary.sync_modules),
        temperature: camera.signals.temp,
        motionEnabled: camera.enabled ? true : false,
      };
    });
  }

  /**
   * a network (or sync module) can be armed or disarmed, which applies to all cameras on that network
   *
   * @param networkId : number
   * @param arm : boolean
   * @returns Promise<boolean>
   */
  async setNetworkState(networkId: number, arm: boolean): Promise<boolean> {
    const result = await this.blink
      .setArmed(arm, [networkId])
      .catch((error) => {
        console.log(error);
        throw error;
      });

    console.log('system id ' + networkId);
    console.log('system ', result[networkId]);

    return result?.[0] ? true : false;
  }

  /**
   * a network (or sync module) can be armed or disarmed, which applies to all cameras on that network
   *
   * @param networkId : number
   * @param motionEnabled : boolean
   * @returns Promise<boolean>
   */
  async setMotionState(
    cameraId: string,
    motionEnabled: boolean,
  ): Promise<boolean> {
    // our camera id is a combination of network_id and camera id, separated by a hyphen
    const [, blinkCameraId] = cameraId.split('-');

    const cameras = await this.blink.getCameras();
    this.blink.getLinks();

    const camera = cameras[blinkCameraId];
    if (!camera) {
      console.warn('Camera not found for id', cameraId);
      return false;
    }

    // console.log('camera: ', camera);

    const result = (await camera
      .setMotionDetect(motionEnabled)
      .catch((error) => {
        console.log(error);
        return null;
      })) as unknown;

    return result ? true : false;
  }
}
