import {
  comparePasswordPayload,
  comparePasswordRT,
  PasswordHasherIF,
} from "./type";

class AbstractPasswordHasher implements PasswordHasherIF {
  async hashPassword(_: string): Promise<string> {
    throw new Error("PASSWORD_HASH.METHOD_NOT_IMPLEMENTED");
  }
  async comparePassword(_: comparePasswordPayload): Promise<void> {
    throw new Error("PASSWORD_HASH.METHOD_NOT_IMPLEMENTED");
  }
}

export default AbstractPasswordHasher;
