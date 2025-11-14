import RegisteredUser from "../../Domains/user/entites/RegisteredUser";
import RegisterUser from "../../Domains/user/entites/RegisterUser";
import { RegisterUserPayload } from "../../Domains/user/entites/type";
import { UserRepositoryIF } from "../../Domains/user/type";
import { PasswordHasherIF } from "../security/type";
import { RegisterUseCasePayload } from "./type";

class RegisterUseCase {
  private pwh: PasswordHasherIF;
  private usrp: UserRepositoryIF;
  constructor(pwh: PasswordHasherIF, usrp: UserRepositoryIF) {
    this.pwh = pwh;
    this.usrp = usrp;
  }

  public async execute(p: RegisterUseCasePayload): Promise<RegisteredUser> {
    const registeredUser = new RegisterUser(p);
    await this.usrp.verifyAvailableUsername(registeredUser.username);
    const hashedPassword = await this.pwh.hashPassword(
      registeredUser.password,
    );
    const newUser: RegisterUserPayload = {
      fullname: registeredUser.fullname,
      password: hashedPassword,
      username: registeredUser.username
    }
    return await this.usrp.addUser(newUser);
  }
}

export default RegisterUseCase;
