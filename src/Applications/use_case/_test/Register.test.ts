import AbstractUserRepository from "../../../Domains/user/UserRepository"
import AbstractPasswordHasher from "../../security/PasswordHasher"
import RegisterUseCase from "../Register"
import { RegisterUseCasePayload } from "../type"

describe("RegisterUseCase test", () => {
  it("Should orchestrating", async () => {
    const p: RegisterUseCasePayload = {
      fullname: "Muhammad Fadhil Syahputra",
      password: "8phtnsf7",
      username: "fadhil123"
    }
    const hashed = "8237489127347ajkbsdfgays"
    const usrp = new AbstractUserRepository()
    const pwh = new AbstractPasswordHasher()
    usrp.verifyAvailableUsername = jest.fn().mockImplementation(() => Promise.resolve())
    usrp.addUser = jest.fn().mockImplementation(() => Promise.resolve())
    pwh.hashPassword = jest.fn().mockImplementation(() => Promise.resolve(hashed))
    const useCase = new RegisterUseCase(pwh, usrp)
    await useCase.execute(p)
    expect(usrp.verifyAvailableUsername).toHaveBeenCalledWith(p.username)
    expect(pwh.hashPassword).toHaveBeenCalledWith(p.password)
    expect(usrp.addUser).toHaveBeenCalledWith({
      ...p, password: hashed
    })
  })
})
