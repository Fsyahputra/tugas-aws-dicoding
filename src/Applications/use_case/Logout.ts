import { checkNull, checkType } from "../../Commons/Util";
import { AuthRepositoryIF } from "../../Domains/auth/type";
import { LogoutUseCasePayload } from "./type";

class LogoutUseCase {
  private arsp: AuthRepositoryIF;
  constructor(arsp: AuthRepositoryIF) {
    this.arsp = arsp;
  }

  async execute(p: LogoutUseCasePayload): Promise<void> {
    this.verifyPayload(p);
    await this.arsp.checkAvailabilityToken(p.refreshToken);
    await this.arsp.deleteToken(p.refreshToken);
  }

  private verifyPayload(p: LogoutUseCasePayload): void {
    if (!checkNull(p.refreshToken)) {
      throw new Error(
        "DELETE_AUTHENTICATION_USE_CASE.NOT_CONTAIN_REFRESH_TOKEN",
      );
    }
    if (!checkType(p.refreshToken)) {
      throw new Error(
        "DELETE_AUTHENTICATION_USE_CASE.PAYLOAD_NOT_MEET_DATA_TYPE_SPECIFICATION",
      );
    }
  }
}

export default LogoutUseCase;
