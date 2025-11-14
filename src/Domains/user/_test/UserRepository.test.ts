import AbstractUserRepository from "../UserRepository";

describe("AbstractUserRepository Test", () => {
  it("should throw error if addUser method called", async () => {
    const urps = new AbstractUserRepository();
    // @ts-expect-error
    await expect(urps.addUser({})).rejects.toThrow(
      "USER_REPOSITORY.METHOD_NOT_IMPLEMENTED",
    );
  });

  it("should throw error if verifyAvailableUsername method called", async () => {
    const urps = new AbstractUserRepository();
    await expect(urps.verifyAvailableUsername("")).rejects.toThrow(
      "USER_REPOSITORY.METHOD_NOT_IMPLEMENTED",
    );
  });

  it("should throw error if getIdByUsername method called", async () => {
    const urps = new AbstractUserRepository();
    await expect(urps.getIdByUsername("")).rejects.toThrow(
      "USER_REPOSITORY.METHOD_NOT_IMPLEMENTED",
    );
  });

  it("should throw error if getPasswordByUsername method called", async () => {
    const urps = new AbstractUserRepository();
    await expect(urps.getPasswordByUsername("")).rejects.toThrow(
      "USER_REPOSITORY.METHOD_NOT_IMPLEMENTED",
    );
  });
});
