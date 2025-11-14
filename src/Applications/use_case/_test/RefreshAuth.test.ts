import AbstractAuthRepository from "../../../Domains/auth/AuthRepository"
import AbstractTokenManager from "../../security/TokenManager"
import { DecodePayloadRT } from "../../security/type"
import RefreshAuthUseCase from "../RefreshAuth"
import { RefreshAuthUseCasePayload } from "../type"

describe("RefreshAuth test", () => {
  const arsp = new AbstractAuthRepository()
  const tm = new AbstractTokenManager()
  it("should throw error if refreshToken is not string", async () => {
    const refreshToken = 10
    const useCase = new RefreshAuthUseCase(arsp, tm)
    // @ts-expect-error
    await expect(useCase.execute({ refreshToken: refreshToken })).rejects.toThrow("REFRESH_AUTH_USE_CASE.PAYLOAD_NOT_MEET_DATA_TYPE_SPECIFICATION")
  })

  it("should throw error if refreshToken is null", async () => {
    const refreshToken = null
    const useCase = new RefreshAuthUseCase(arsp, tm)
    // @ts-expect-error
    await expect(useCase.execute({ refreshToken: refreshToken })).rejects.toThrow("REFRESH_AUTH_USE_CASE.NOT_CONTAIN_REFRESH_TOKEN")
  })

  it("Should orchestrating", async () => {
    const p: RefreshAuthUseCasePayload = {
      refreshToken: "validToken"
    }
    const decoded: DecodePayloadRT = {
      id: "realUser",
      username: "realUSername"
    }
    const newToken = "newValidToken"
    tm.verifyRefreshToken = jest.fn().mockImplementation(() => Promise.resolve())
    arsp.deleteToken = jest.fn().mockImplementation(() => Promise.resolve())
    arsp.checkAvailabilityToken = jest.fn().mockImplementation(() => Promise.resolve())
    tm.decodePayload = jest.fn().mockImplementation(() => Promise.resolve(decoded))
    tm.createRefreshToken = jest.fn().mockImplementation(() => Promise.resolve(newToken))

    const useCase = new RefreshAuthUseCase(arsp, tm)
    await useCase.execute(p)
    expect(tm.verifyRefreshToken).toHaveBeenCalledWith(p.refreshToken)
    expect(tm.decodePayload).toHaveBeenCalledWith(p.refreshToken)
    expect(arsp.deleteToken).toHaveBeenCalledWith(p.refreshToken)
    expect(tm.createRefreshToken).toHaveBeenCalledWith(decoded)
  })
})
