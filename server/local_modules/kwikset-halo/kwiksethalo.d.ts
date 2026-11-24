import { ApiConfig, Credentials } from "./types";
export declare class KwiksetHalo {
    private credentials;
    private config?;
    static login(email: string, password: string): Promise<Credentials | null>;
    static loginWithMfaCallback(email: string, password: string, callback: () => Promise<string>): Promise<Credentials | null>;
    static loginWithCreds(email: string, password: string, idToken: string, accessToken: string, refreshToken: string): Promise<Credentials | null>;
    private api;
    constructor(credentials: Credentials, config?: ApiConfig | undefined);
    getHomes: () => Promise<import("./types").Home[]>;
    getDevices: (homeId: string) => Promise<import("./types").Device[]>;
    getLockState: (deviceId: string) => Promise<import("./types").Lock>;
    setLockState: (deviceId: string, locked: boolean) => Promise<boolean>;
}
//# sourceMappingURL=kwiksethalo.d.ts.map