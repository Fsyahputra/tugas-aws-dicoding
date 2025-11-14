export interface PasswordHasherIF {
  hashPassword(password: string): Promise<string>;
  comparePassword(payload: comparePasswordPayload): Promise<void>;
}

export type comparePasswordPayload = {
  encryptedPassword: string;
  password: string;
};

export type comparePasswordRT = {};

export interface TokenManagerIF {
  createRefreshToken(payload: createTokenPayload): Promise<string>;
  createAccessToken(payload: createTokenPayload): Promise<string>;
  verifyRefreshToken(token: string): Promise<VerifyRefreshTokenRT>;
  decodePayload(token: string): Promise<DecodePayloadRT>;
}

export type createTokenPayload = {
  username: string;
  id: string;
};

export type VerifyRefreshTokenRT = createTokenPayload;

export type DecodePayloadRT = createTokenPayload;
