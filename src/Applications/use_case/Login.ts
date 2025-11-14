import NewAuth from "../../Domains/auth/entities/NewAuth";
import { AuthRepositoryIF } from "../../Domains/auth/type";
import UserLogin from "../../Domains/user/entites/UserLogin";
import { UserRepositoryIF } from "../../Domains/user/type";
import { PasswordHasherIF, TokenManagerIF } from "../security/type";
import { LoginUseCasePayload } from "./type";

class LoginUseCase {
  private usrp: UserRepositoryIF;
  private pwh: PasswordHasherIF;
  private tm: TokenManagerIF;
  private arsp: AuthRepositoryIF;

  constructor(
    usrp: UserRepositoryIF,
    pwh: PasswordHasherIF,
    tm: TokenManagerIF,
    arsp: AuthRepositoryIF,
  ) {
    this.usrp = usrp;
    this.pwh = pwh;
    this.tm = tm;
    this.arsp = arsp;
  }

  async execute(p: LoginUseCasePayload): Promise<NewAuth> {
    const userLogin = new UserLogin(p);
    const encryptedPassword = await this.usrp.getPasswordByUsername(
      userLogin.username,
    );
    await this.pwh.comparePassword({
      password: userLogin.password,
      encryptedPassword: encryptedPassword,
    });
    const id = await this.usrp.getIdByUsername(userLogin.username);
    const accessToken = await this.tm.createAccessToken({
      id: id,
      username: userLogin.username,
    });
    const refreshToken = await this.tm.createRefreshToken({
      id: id,
      username: userLogin.username,
    });
    const newAuth = new NewAuth({ accessToken, refreshToken });
    await this.arsp.addToken({
      token: newAuth.refreshToken,
      userId: id
    });
    return newAuth;
  }
}

export default LoginUseCase;
