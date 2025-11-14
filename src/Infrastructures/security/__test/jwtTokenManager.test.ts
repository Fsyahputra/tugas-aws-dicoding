import { loadEnv } from "../../utils";
loadEnv();
import jwt from "jsonwebtoken";
import TokenManager, { JWTKeys } from "../jwtTokenManager";
import { createTokenPayload } from "../../../Applications/security/type";
const keys: JWTKeys = {
  accessKey: process.env.ACCESS_KEY!,
  refreshKey: process.env.REFRESH_KEY!,
};

const createPayload = (
  ovr: Partial<createTokenPayload> = {},
): createTokenPayload => {
  return {
    id: "fadhil",
    username: "fadhul username",
    ...ovr,
  };
};
const service = new TokenManager(jwt, keys);
describe("a jwtTokenManager test", () => {
  describe("createAccessToken", () => {
    it("Should create access token", async () => {
      const payload = createPayload();
      const token: string = await service.createAccessToken(payload);
      expect(token).toBeDefined();
      const decoded = jwt.decode(token) as createTokenPayload;
      expect(decoded.id).toBe(payload.id);
      expect(decoded.username).toBe(payload.username);
    });
    it("Should decoded well", async () => {
      const payload: createTokenPayload = createPayload();
      const token: string = await service.createAccessToken(payload);
      const decoded = jwt.verify(token, keys.accessKey) as createTokenPayload;
      expect(decoded.id).toBe(payload.id);
      expect(decoded.username).toBe(payload.username);
    });
  });
  describe("createRefreshToken", () => {
    it("Should create access token", async () => {
      const payload: createTokenPayload = createPayload();
      const token: string = await service.createRefreshToken(payload);
      expect(token).toBeDefined();
      const decoded = jwt.decode(token) as createTokenPayload;
      expect(decoded.id).toBe(payload.id);
      expect(decoded.username).toBe(payload.username);
    });
    it("Should decoded well", async () => {
      const payload: createTokenPayload = createPayload();
      const token: string = await service.createRefreshToken(payload);
      const decoded = jwt.verify(token, keys.refreshKey) as createTokenPayload;
      expect(decoded.id).toBe(payload.id);
      expect(decoded.username).toBe(payload.username);
    });
  });
  describe("verifyRefreshToken", () => {
    it("Should decoded refreshToken", async () => {
      const payload: createTokenPayload = createPayload();
      const encodedToken = jwt.sign(payload, keys.refreshKey, {
        expiresIn: "20m",
      });
      const decodedToken = await service.verifyRefreshToken(encodedToken);
      expect(decodedToken).toBeDefined();
      expect(decodedToken.id).toBe(payload.id);
      expect(decodedToken.username).toBe(payload.username);
    });
    it("Should throw err if refreshToken invalid", async () => {
      const invalidToken = "invalidToken";
      await expect(service.verifyRefreshToken(invalidToken)).rejects.toThrow(
        "token anda invalid",
      );
    });
    it("Should return err if refreshToken expired", async () => {
      const payload = createPayload();
      const encodedToken = jwt.sign(payload, keys.refreshKey, {
        expiresIn: "1ms",
      });
      await new Promise((resolve) => setTimeout(() => resolve({}), 200));
      await expect(service.verifyRefreshToken(encodedToken)).rejects.toThrow(
        "token anda invalid",
      );
    });
    it("Should return err if token signed with invalid key", async () => {
      const payload = createPayload();
      const encodedToken = jwt.sign(payload, "invalidKeys", {
        expiresIn: "10h",
      });
      await expect(service.verifyRefreshToken(encodedToken)).rejects.toThrow(
        "token anda invalid",
      );
    });
  });

  describe("decodePayload", () => {
    it("Should decoded accessToken", async () => {
      const payload: createTokenPayload = createPayload();
      const encodedToken = jwt.sign(payload, keys.accessKey, {
        expiresIn: "20m",
      });

      const decodedToken = await service.decodePayload(encodedToken);
      expect(decodedToken).toBeDefined();
      expect(decodedToken.id).toBe(payload.id);
      expect(decodedToken.username).toBe(payload.username);
    });
    it("Should throw err if accessToken invalid", async () => {
      const invalidToken = "invalidToken";
      await expect(service.decodePayload(invalidToken)).rejects.toThrow(
        "token anda invalid",
      );
    });
    it("Should return err if refreshToken expired", async () => {
      const payload = createPayload();
      const encodedToken = jwt.sign(payload, keys.refreshKey, {
        expiresIn: "1ms",
      });
      await new Promise((resolve) => setTimeout(() => resolve({}), 200));
      await expect(service.decodePayload(encodedToken)).rejects.toThrow(
        "token anda invalid",
      );
    });
    it("Should return err if token signed with invalid key", async () => {
      const payload = createPayload();
      const encodedToken = jwt.sign(payload, "invalidKeys", {
        expiresIn: "10h",
      });
      await expect(service.decodePayload(encodedToken)).rejects.toThrow(
        "token anda invalid",
      );
    });
  });
});
