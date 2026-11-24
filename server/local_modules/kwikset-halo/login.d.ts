import { Credentials } from "./types";
/**
 * main login method.  If you have MFA enabled, it will prompt you
 * for the code sent to your phone and then return credentials.  If you
 * don't have MFA enabled, it will log you in and return the credentials.
 */
export declare const login: (email: string, password: string, mfaCallback: () => Promise<string>) => Promise<Credentials | null>;
/**
 * Use this method to log in with previously acquired credentials.
 * This can be used to avoid the MFA challenge if you have already
 * logged in previously and still have valid tokens.
 *
 * You can use refreshCreds() to keep revalidating the token
 */
export declare const loginWithCreds: (email: string, password: string, idToken: string, accessToken: string, refreshToken: string) => Promise<Credentials | null>;
/**
 * Refresh the current token.  You can use this to keep the token fresh
 * in the background.  This is useful if you want to keep the token
 * alive for a long time without having to log in again.
 *
 * Example usage:
 *
 * setInterval(refreshCreds, 10 * 60 * 1000);
 * const idToken = await refreshCreds();
 * console.info("Logged in!");
 * return true;
 *
 * @returns {Promise<string | null>} The id token if successful, null if not.
 */
export declare const refreshCreds: () => Promise<string | null>;
//# sourceMappingURL=login.d.ts.map