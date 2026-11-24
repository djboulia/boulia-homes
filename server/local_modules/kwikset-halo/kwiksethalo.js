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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KwiksetHalo = void 0;
var constants = __importStar(require("./constants"));
var login_1 = require("./login");
var kwiksetapi_1 = require("./kwiksetapi");
var promises_1 = __importDefault(require("readline/promises"));
var prompt = function (message) { return __awaiter(void 0, void 0, void 0, function () {
    var rl, answer;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                rl = promises_1.default.createInterface({
                    input: process.stdin,
                    output: process.stdout,
                });
                return [4 /*yield*/, rl.question(message)];
            case 1:
                answer = _a.sent();
                rl.close(); // stop listening
                return [2 /*return*/, answer];
        }
    });
}); };
var KwiksetHalo = /** @class */ (function () {
    function KwiksetHalo(credentials, config) {
        var _this = this;
        this.credentials = credentials;
        this.config = config;
        this.getHomes = function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.getHomes(this.credentials.idToken)];
            });
        }); };
        this.getDevices = function (homeId) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.getDevices(this.credentials.idToken, homeId)];
            });
        }); };
        this.getLockState = function (deviceId) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.getLockState(this.credentials.idToken, deviceId)];
            });
        }); };
        this.setLockState = function (deviceId, locked) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.setLockState(this.credentials.idToken, deviceId, locked)];
            });
        }); };
        this.credentials = credentials;
        this.config = config
            ? config
            : {
                host: constants.API_HOST,
                userAgent: constants.API_USER_AGENT,
                lockUserName: constants.LOCK_USER_NAME,
                lockUserDevice: constants.LOCK_USER_DEVICE,
            };
        this.api = new kwiksetapi_1.KwiksetApi(this.config);
        // automatically refresh the token at regular intervals
        var refreshToken = function () { return __awaiter(_this, void 0, void 0, function () {
            var newToken;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        console.info("Refreshing token... old token: ", this.credentials.idToken);
                        return [4 /*yield*/, (0, login_1.refreshCreds)()];
                    case 1:
                        newToken = _a.sent();
                        if (!newToken) {
                            console.error("Failed to refresh credentials");
                            return [2 /*return*/];
                        }
                        console.info("New token: ", newToken);
                        // update our token
                        this.credentials.idToken = newToken;
                        return [2 /*return*/];
                }
            });
        }); };
        setInterval(refreshToken, constants.TOKEN_REFRESH_INTERVAL);
    }
    KwiksetHalo.login = function (email, password) {
        return __awaiter(this, void 0, void 0, function () {
            var mfaCallback;
            var _this = this;
            return __generator(this, function (_a) {
                mfaCallback = function () { return __awaiter(_this, void 0, void 0, function () {
                    var code;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, prompt("Enter the code sent to your phone (or press Ctrl+C to cancel): ")];
                            case 1:
                                code = _a.sent();
                                return [2 /*return*/, code];
                        }
                    });
                }); };
                return [2 /*return*/, (0, login_1.login)(email, password, mfaCallback)];
            });
        });
    };
    KwiksetHalo.loginWithMfaCallback = function (email, password, callback) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // if MFA is enabled, custom callback will be used to retrieve the code
                return [2 /*return*/, (0, login_1.login)(email, password, callback)];
            });
        });
    };
    KwiksetHalo.loginWithCreds = function (email, password, idToken, accessToken, refreshToken) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, (0, login_1.loginWithCreds)(email, password, idToken, accessToken, refreshToken)];
            });
        });
    };
    return KwiksetHalo;
}());
exports.KwiksetHalo = KwiksetHalo;
//# sourceMappingURL=kwiksethalo.js.map