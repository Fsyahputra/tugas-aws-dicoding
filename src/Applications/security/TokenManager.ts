import {
  TokenManagerIF,
  VerifyRefreshTokenRT,
  DecodePayloadRT,
  createTokenPayload,
} from "./type";

class AbstractTokenManager implements TokenManagerIF {
  async createRefreshToken(_: createTokenPayload): Promise<string> {
    throw new Error("AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED");
  }

  async createAccessToken(_: createTokenPayload): Promise<string> {
    throw new Error("AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED");
  }
  async verifyRefreshToken(_: string): Promise<VerifyRefreshTokenRT> {
    throw new Error("AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED");
  }
  async decodePayload(_: string): Promise<DecodePayloadRT> {
    throw new Error("AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED");
  }
}

export default AbstractTokenManager;
