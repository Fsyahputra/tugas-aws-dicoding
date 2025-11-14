import AbstractTokenManager from "../TokenManager";

describe("TokenManagerIF", () => {
  it("should throw error when calling unimplementedmethod", async () => {
    const atm = new AbstractTokenManager();
    await expect(
      // @ts-expect-error
      atm.createRefreshToken({}),
    ).rejects.toThrow("AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED");

    // @ts-expect-error
    await expect(atm.decodePayload()).rejects.toThrow(
      "AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED",
    );
    await expect(
      // @ts-expect-error
      atm.verifyRefreshToken({}),
    ).rejects.toThrow("AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED");
    await expect(
      // @ts-expect-error
      atm.createAccessToken({}),
    ).rejects.toThrow("AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED");
  });
});
