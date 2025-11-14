import AbstractPasswordHasher from "../PasswordHasher";

describe("PasswordHasherIF", () => {
  it("should throw error when calling unimplementedmethod", async () => {
    const pwh = new AbstractPasswordHasher();

    // @ts-expect-error
    await expect(pwh.comparePassword({})).rejects.toThrowErrorMatchingSnapshot(
      "AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED",
    );
    // @ts-expect-error
    await expect(pwh.hashPassword({})).rejects.toThrowErrorMatchingSnapshot(
      "AUTHENTICATION_TOKEN_MANAGER.METHOD_NOT_IMPLEMENTED",
    );
  });
});
