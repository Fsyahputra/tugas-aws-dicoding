import { Request as R, ResponseToolkit as H, Lifecycle as RT } from "@hapi/hapi"
import { Container } from "instances-container";
import { RegisterUseCasePayload } from "../../../../Applications/use_case/type";
import RegisterUseCase from "../../../../Applications/use_case/Register";
import { ResType } from "../../type";

class UserHandler {
  private cont: Container
  constructor(cont: Container) {
    this.cont = cont
  }

  public async postUserHandler(r: R, h: H): Promise<RT.ReturnValue> {
    const p = r.payload as RegisterUseCasePayload
    const useCase = this.cont.getInstance(RegisterUseCase.name) as RegisterUseCase
    const registered = await useCase.execute(p)
    const resPayload: ResType<typeof registered> = {
      status: "success",
      data: registered
    }
    return h.response(resPayload)
  }
}


export default UserHandler
