import RegisteredUser from "./entites/RegisteredUser";
import { RegisterUserPayload } from "./entites/type";
import { UserRepositoryIF, } from "./type";

class AbstractUserRepository implements UserRepositoryIF {
  async addUser(_: RegisterUserPayload): Promise<RegisteredUser> {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async verifyAvailableUsername(_: string): Promise<void> {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getPasswordByUsername(_: string): Promise<string> {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getIdByUsername(_: string): Promise<string> {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

export default AbstractUserRepository;
