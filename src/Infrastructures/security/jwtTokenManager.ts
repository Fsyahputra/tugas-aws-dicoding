import jwt from "jsonwebtoken";
import {
  createTokenPayload,
  DecodePayloadRT,
  TokenManagerIF,
  VerifyRefreshTokenRT,
} from "../../Applications/security/type";
import AuthorizationError from "../../Commons/AuthorizationError";

export type JWTKeys = {
  refreshKey: string;
  accessKey: string;
};

type Unit =
  | "Years"
  | "Year"
  | "Yrs"
  | "Yr"
  | "Y"
  | "Weeks"
  | "Week"
  | "W"
  | "Days"
  | "Day"
  | "D"
  | "Hours"
  | "Hour"
  | "Hrs"
  | "Hr"
  | "H"
  | "Minutes"
  | "Minute"
  | "Mins"
  | "Min"
  | "M"
  | "Seconds"
  | "Second"
  | "Secs"
  | "Sec"
  | "s"
  | "Milliseconds"
  | "Millisecond"
  | "Msecs"
  | "Msec"
  | "Ms";

type UnitAnyCase = Unit | Uppercase<Unit> | Lowercase<Unit>;

type StringValue =
  | `${number}`
  | `${number}${UnitAnyCase}`
  | `${number} ${UnitAnyCase}`;

class TokenManager implements TokenManagerIF {
  private tm: typeof jwt;
  private refreshKey: string;
  private accessKey: string;
  private accessTokenExp: StringValue = "15m";
  private refreshTokenExp: StringValue = "7d";
  constructor(tm: typeof jwt, keys: JWTKeys) {
    this.tm = tm;
    this.refreshKey = keys.refreshKey;
    this.accessKey = keys.accessKey;
  }

  private createToken(
    payload: createTokenPayload,
    key: string,
    exp: StringValue,
  ): string {
    return this.tm.sign(payload, key, {
      expiresIn: exp,
    });
  }
  private verifyToken<T>(token: string, key: string): T {
    try {
      const decoded = this.tm.verify(token, key);
      return decoded as T;
    } catch {
      throw new AuthorizationError("token anda invalid");
    }
  }
  public async createAccessToken(payload: createTokenPayload): Promise<string> {
    return this.createToken(payload, this.accessKey, this.accessTokenExp);
  }
  public async createRefreshToken(
    payload: createTokenPayload,
  ): Promise<string> {
    return this.createToken(payload, this.refreshKey, this.refreshTokenExp);
  }
  public async decodePayload(token: string): Promise<DecodePayloadRT> {
    return this.verifyToken<DecodePayloadRT>(token, this.accessKey);
  }
  public async verifyRefreshToken(
    token: string,
  ): Promise<VerifyRefreshTokenRT> {
    return this.verifyToken<VerifyRefreshTokenRT>(token, this.refreshKey);
  }
}

export default TokenManager;
