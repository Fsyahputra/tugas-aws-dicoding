import RegisteredUser from "./entites/RegisteredUser";
import { RegisterUserPayload } from "./entites/type";

export type AddUserRT = {
  id: string;
};

export interface UserRepositoryIF {
  addUser(registerUser: RegisterUserPayload): Promise<RegisteredUser>;
  verifyAvailableUsername(username: string): Promise<void>;
  getPasswordByUsername(username: string): Promise<string>;
  getIdByUsername(username: string): Promise<string>;
}
