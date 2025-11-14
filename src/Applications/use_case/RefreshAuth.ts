import { checkNull, checkType } from "../../Commons/Util";
import { AuthRepositoryIF } from "../../Domains/auth/type";
import { TokenManagerIF } from "../security/type";
import { RefreshAuthUseCasePayload } from "./type";

class RefreshAuthUseCase {
  private arsp: AuthRepositoryIF
  private tm: TokenManagerIF
  constructor(asrp: AuthRepositoryIF, tm: TokenManagerIF) {
    this.arsp = asrp
    this.tm = tm
  }

  public async execute(p: RefreshAuthUseCasePayload): Promise<string> {
    this.verifyPayload(p)
    await this.tm.verifyRefreshToken(p.refreshToken)
    await this.arsp.checkAvailabilityToken(p.refreshToken)
    const { id, username } = await this.tm.decodePayload(p.refreshToken)
    await this.arsp.deleteToken(p.refreshToken)
    const newToken = await this.tm.createRefreshToken({ id, username })
    return newToken
  }

  private verifyPayload(p: RefreshAuthUseCasePayload): void {
    if (!checkNull(p.refreshToken)) {
      throw new Error(
        "REFRESH_AUTH_USE_CASE.NOT_CONTAIN_REFRESH_TOKEN",
      );
    }
    if (!checkType(p.refreshToken)) {
      throw new Error(
        "REFRESH_AUTH_USE_CASE.PAYLOAD_NOT_MEET_DATA_TYPE_SPECIFICATION",
      );
    }
  }
}

export default RefreshAuthUseCase
