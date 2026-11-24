import { ApiConfig, Device, Home, Lock } from "./types";
export declare class KwiksetApi {
    private config;
    constructor(config: ApiConfig);
    private apiRequest;
    getHomes: (idToken: string) => Promise<Home[]>;
    getDevices: (idToken: string, homeId: string) => Promise<Device[]>;
    getLockState: (idToken: string, deviceId: string) => Promise<Lock>;
    setLockState: (idToken: string, deviceId: string, locked: boolean) => Promise<boolean>;
}
//# sourceMappingURL=kwiksetapi.d.ts.map