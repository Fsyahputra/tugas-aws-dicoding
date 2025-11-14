import AbstractAuthRepository from "../AuthRepository";

describe("an AbstractAuthRepository test", () => {
  it("should throw error if addToken method called", async () => {
    const arps = new AbstractAuthRepository();
    await expect(arps.addToken("")).rejects.toThrow(
      "AUTHENTICATION_REPOSITORY.METHOD_NOT_IMPLEMENTED",
    );
  });

  it("should throw error if checkAvailability method called", async () => {
    const arps = new AbstractAuthRepository();
    await expect(arps.checkAvailabilityToken("")).rejects.toThrow(
      "AUTHENTICATION_REPOSITORY.METHOD_NOT_IMPLEMENTED",
    );
  });

  it("should throw error if deleteToken method called", async () => {
    const arps = new AbstractAuthRepository();
    await expect(arps.deleteToken("")).rejects.toThrow(
      "AUTHENTICATION_REPOSITORY.METHOD_NOT_IMPLEMENTED",
    );
  });
});
