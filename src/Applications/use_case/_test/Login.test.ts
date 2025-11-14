import AbstractAuthRepository from "../../../Domains/auth/AuthRepository"
import NewAuth from "../../../Domains/auth/entities/NewAuth"
import AbstractUserRepository from "../../../Domains/user/UserRepository"
import UserRepository from "../../../Infrastructures/repository/UserRepositoryPostgres"
import AbstractPasswordHasher from "../../security/PasswordHasher"
import AbstractTokenManager from "../../security/TokenManager"
import LoginUseCase from "../Login"
import { LoginUseCasePayload } from "../type"

describe('Login', () => {
  it("should orchestrating action correctly", async () => {
    const payload: LoginUseCasePayload = {
      password: "8phtnsf7",
      username: "fadhil123"
    }
    const rt = "refreshToken"
    const at = "accessToken"
    const uid = "userId"
    const encr = "encrypted"
    const mockUsrp = new AbstractUserRepository()
    const mockTm = new AbstractTokenManager()
    const mockArsp = new AbstractAuthRepository()
    const mockPwh = new AbstractPasswordHasher()
    mockArsp.addToken = jest.fn().mockImplementation(() => Promise.resolve())
    mockUsrp.getPasswordByUsername = jest.fn().mockImplementation(() => Promise.resolve(encr))
    mockPwh.comparePassword = jest.fn().mockImplementation(() => Promise.resolve())
    mockUsrp.getIdByUsername = jest.fn().mockImplementation(() => Promise.resolve(uid))
    mockTm.createRefreshToken = jest.fn().mockImplementation(() => Promise.resolve(rt))
    mockTm.createAccessToken = jest.fn().mockImplementation(() => Promise.resolve(at))

    const useCase = new LoginUseCase(mockUsrp, mockPwh, mockTm, mockArsp)
    const authObj: NewAuth = await useCase.execute(payload)
    expect(authObj).toBeInstanceOf(NewAuth)
    expect(authObj).toBeDefined()

    expect(mockArsp.addToken).toHaveBeenCalledWith({
      token: authObj.refreshToken,
      userId: uid
    })
    expect(mockUsrp.getPasswordByUsername).toHaveBeenCalledWith(payload.username)
    expect(mockTm.createAccessToken).toHaveBeenCalledWith({
      id: uid,
      username: payload.username
    })
    expect(mockTm.createRefreshToken).toHaveBeenCalledWith({
      id: uid,
      username: payload.username
    })

    expect(mockPwh.comparePassword).toHaveBeenCalledWith({
      password: payload.password,
      encryptedPassword: encr
    })
  })
})
