"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.refreshCreds = exports.loginWithCreds = exports.login = void 0;
var amazon_cognito_identity_js_1 = require("amazon-cognito-identity-js");
var aws_amplify_1 = require("aws-amplify");
var constants = __importStar(require("./constants"));
aws_amplify_1.Amplify.configure({
    Auth: {
        region: constants.COGNITO_AWS_REGION,
        userPoolId: constants.COGNITO_USER_POOL_ID,
        userPoolWebClientId: constants.COGNITO_USER_POOL_CLIENT,
        authenticationFlowType: "CUSTOM_AUTH",
    },
});
var getCredentialsFromSession = function (user) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, new Promise(function (resolve) {
                user.getSession(function (err, session) {
                    if (err) {
                        resolve(null);
                        return;
                    }
                    resolve({
                        idToken: session.idToken.jwtToken,
                        accessToken: session.accessToken.jwtToken,
                        refreshToken: session.refreshToken.token,
                    });
                });
            })];
    });
}); };
var getCurrentUserCredentials = function () { return __awaiter(void 0, void 0, void 0, function () {
    var log, authenticatedUser, credentials, err_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                log = console;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, aws_amplify_1.Auth.currentAuthenticatedUser()];
            case 2:
                authenticatedUser = _a.sent();
                if (!authenticatedUser) {
                    log.error("getCurrentUserCredentials: No authenticated user found");
                    return [2 /*return*/, null];
                }
                return [4 /*yield*/, getCredentialsFromSession(authenticatedUser)];
            case 3:
                credentials = _a.sent();
                return [2 /*return*/, credentials];
            case 4:
                err_1 = _a.sent();
                log.error("Failed to get user credentials: ".concat(err_1, "."));
                return [2 /*return*/, null];
            case 5: return [2 /*return*/];
        }
    });
}); };
/**
 * Internal method to complete login with multi-factor authentication
 * This will send a Multi-factor challenge to the user
 * Then call the supplied callback to get the code from the user
 * It will return the credentials if successful.
 */
var mfaChallenge = function (user, mfaCodeCallback) { return __awaiter(void 0, void 0, void 0, function () {
    var log, code;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                log = console;
                log.debug("Running kwikset MFA login");
                if ((user === null || user === void 0 ? void 0 : user.challengeName) !== "CUSTOM_CHALLENGE") {
                    log.error("Unknown auth challenge name ".concat(user === null || user === void 0 ? void 0 : user.challengeName, " - Make sure your username and password are correct."));
                    return [2 /*return*/, null];
                }
                return [4 /*yield*/, aws_amplify_1.Auth.sendCustomChallengeAnswer(user, "answerType:generateCode,medium:phone,codeType:login")];
            case 1:
                _a.sent();
                log.info("Generated mfa code, waiting for input");
                return [4 /*yield*/, mfaCodeCallback()];
            case 2:
                code = _a.sent();
                log.info("Input received: ".concat(code, ". Verifying..."));
                return [4 /*yield*/, aws_amplify_1.Auth.sendCustomChallengeAnswer(user, "answerType:verifyCode,medium:phone,codeType:login,code:".concat(code))];
            case 3:
                _a.sent();
                return [2 /*return*/, getCurrentUserCredentials()];
        }
    });
}); };
/**
 * main login method.  If you have MFA enabled, it will prompt you
 * for the code sent to your phone and then return credentials.  If you
 * don't have MFA enabled, it will log you in and return the credentials.
 */
var login = function (email, password, mfaCallback) { return __awaiter(void 0, void 0, void 0, function () {
    var log, user, err_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                log = console;
                log.debug("Running kwikset login");
                user = null;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, aws_amplify_1.Auth.signIn(email, password)];
            case 2:
                user = _a.sent();
                return [3 /*break*/, 4];
            case 3:
                err_2 = _a.sent();
                log.error("Failed to log in: ".concat(err_2, " - Make sure your username and password are correct."));
                return [2 /*return*/, null];
            case 4:
                if (!user) {
                    log.error("Login failed, no user returned");
                    return [2 /*return*/, null];
                }
                if (user.challengeName === "CUSTOM_CHALLENGE") {
                    log.info("Custom challenge required, proceeding with MFA...");
                    return [2 /*return*/, mfaChallenge(user, mfaCallback)];
                }
                if (user.challengeName === undefined) {
                    log.info("No auth challenge, proceeding...");
                    return [2 /*return*/, getCurrentUserCredentials()];
                }
                log.error("Unknown auth challenge name ".concat(user.challengeName));
                return [2 /*return*/, null];
        }
    });
}); };
exports.login = login;
/**
 * Use this method to log in with previously acquired credentials.
 * This can be used to avoid the MFA challenge if you have already
 * logged in previously and still have valid tokens.
 *
 * You can use refreshCreds() to keep revalidating the token
 */
var loginWithCreds = function (email, password, idToken, accessToken, refreshToken) { return __awaiter(void 0, void 0, void 0, function () {
    var log, cognitoIdToken, cognitoAccessToken, cognitoRefreshToken, user;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                log = console;
                cognitoIdToken = new amazon_cognito_identity_js_1.CognitoIdToken({
                    IdToken: idToken,
                });
                cognitoAccessToken = new amazon_cognito_identity_js_1.CognitoAccessToken({
                    AccessToken: accessToken,
                });
                cognitoRefreshToken = new amazon_cognito_identity_js_1.CognitoRefreshToken({
                    RefreshToken: refreshToken,
                });
                return [4 /*yield*/, aws_amplify_1.Auth.signIn(email, password).catch(function (err) {
                        log.error("Failed to sign in for stored creds login attempt: ".concat(err));
                    })];
            case 1:
                user = _a.sent();
                if (user) {
                    user.setSignInUserSession(new amazon_cognito_identity_js_1.CognitoUserSession({
                        AccessToken: cognitoAccessToken,
                        IdToken: cognitoIdToken,
                        RefreshToken: cognitoRefreshToken,
                    }));
                    return [2 /*return*/, getCredentialsFromSession(user)];
                }
                return [2 /*return*/, null];
        }
    });
}); };
exports.loginWithCreds = loginWithCreds;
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
var refreshCreds = function () { return __awaiter(void 0, void 0, void 0, function () {
    var log, user;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                log = console;
                return [4 /*yield*/, aws_amplify_1.Auth.currentAuthenticatedUser()];
            case 1:
                user = _a.sent();
                return [4 /*yield*/, new Promise(function (resolve) {
                        user.refreshSession(user.getSignInUserSession().getRefreshToken(), function (err, session) {
                            if (err) {
                                log.error("An error occurred refreshing session: ".concat(err));
                                resolve(null);
                                return;
                            }
                            var idToken = session.idToken.jwtToken;
                            resolve(idToken);
                        });
                    })];
            case 2: return [2 /*return*/, _a.sent()];
        }
    });
}); };
exports.refreshCreds = refreshCreds;
//# sourceMappingURL=login.js.map