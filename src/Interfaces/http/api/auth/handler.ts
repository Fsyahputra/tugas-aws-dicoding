import { Container } from "instances-container";
import { Request as R, ResponseToolkit as H, Lifecycle as RT } from "@hapi/hapi"
import LoginUseCase from "../../../../Applications/use_case/Login";
import { LoginUseCasePayload, LogoutUseCasePayload, RefreshAuthUseCasePayload } from "../../../../Applications/use_case/type";
import RefreshAuthUseCase from "../../../../Applications/use_case/RefreshAuth";
import { ResType } from "../../type";
import LogoutUseCase from "../../../../Applications/use_case/Logout";
class AuthHandler {
  private cont: Container
  constructor(containter: Container) {
    this.cont = containter
    this.postAuthHandler.bind(this)
    this.deleteAuthHandler.bind(this)
    this.putAuthHandler.bind(this)
  }

  public async postAuthHandler(r: R, h: H): Promise<RT.ReturnValue> {
    const p = r.payload as LoginUseCasePayload
    const loginUseCase = this.cont.getInstance(LoginUseCase.name) as LoginUseCase
    const { accesToken, refreshToken } = await loginUseCase.execute(p)
    const resPayload: ResType<{
      accesToken: string
      refreshToken: string
    }> = {
      status: "success",
      data: {
        accesToken,
        refreshToken
      }
    }
    const res = h.response((resPayload))
    res.code(201);
    return res
  }

  public async putAuthHandler(r: R, h: H): Promise<RT.ReturnValue> {
    const p = r.payload as RefreshAuthUseCasePayload
    const useCase = this.cont.getInstance(RefreshAuthUseCase.name) as RefreshAuthUseCase
    const accessToken = await useCase.execute(p)
    const resPayload: ResType<string> = {
      data: accessToken,
      status: "success"
    }
    return h.response(resPayload)
  }

  public async deleteAuthHandler(r: R, h: H): Promise<RT.ReturnValue> {
    const p = r.payload as LogoutUseCasePayload
    const useCase = this.cont.getInstance(LogoutUseCase.name) as LogoutUseCase
    await useCase.execute(p)
    const resPayload: ResType<unknown> = {
      status: "success",
    }
    return h.response(resPayload)
  }
}

export default AuthHandler
