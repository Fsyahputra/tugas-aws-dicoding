import PasswordHasher from "../bcryptPasswordHasher";
import bcrypt from "bcrypt";
const service = new PasswordHasher(bcrypt);

describe("a bcrypt password hasher test", () => {
  it("Should hash passwod", async () => {
    const pass = "goodPassword";
    const hashedPassword = await service.hashPassword(pass);
    if (pass === hashedPassword) {
      fail("encrypted password must not be same with original password");
    }
    const isValid = await bcrypt.compare(pass, hashedPassword);
    expect(isValid).toBe(true);
  });
  it("Should not throw error when comparing valid password", async () => {
    const invalidPassword = "badPassword";
    const validPassword = "goodPassword";
    const hashedValidPassword = await bcrypt.hash(validPassword, 10);
    await expect(
      service.comparePassword({
        encryptedPassword: hashedValidPassword,
        password: invalidPassword,
      }),
    ).rejects.toThrow("password yang anda masukkan salah");
  });
  it("Should when comparing valid password ", async () => {
    const validPassword = "goodPassword";
    const hashedValidPassword = await bcrypt.hash(validPassword, 10);
    await expect(
      service.comparePassword({
        encryptedPassword: hashedValidPassword,
        password: validPassword,
      }),
    ).resolves.not.toThrow();
  });
});
