import {
  comparePasswordPayload,
  PasswordHasherIF,
} from "../../Applications/security/type";
import bcrypt from "bcrypt";
import AuthenticationError from "../../Commons/AuthenticationError";

class PasswordHasher implements PasswordHasherIF {
  private saltRound: number = 10;
  private hasher: typeof bcrypt;
  constructor(hasher: typeof bcrypt) {
    this.hasher = hasher;
  }
  public async comparePassword(payload: comparePasswordPayload): Promise<void> {
    const isValid = await this.hasher.compare(
      payload.password,
      payload.encryptedPassword,
    );
    if (!isValid) {
      throw new AuthenticationError("password yang anda masukkan salah");
    }
  }

  public async hashPassword(password: string): Promise<string> {
    const hashedPassword = await this.hasher.hash(password, this.saltRound);
    return hashedPassword;
  }
}

export default PasswordHasher;
