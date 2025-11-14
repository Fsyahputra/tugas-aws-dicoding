import AbstractAuthRepository from "../../../Domains/auth/AuthRepository"
import LogoutUseCase from "../Logout"

describe("LogoutUseCase test", () => {
  const mockArsp = new AbstractAuthRepository()
  it("should throw error if refreshToken is not string", async () => {
    const refreshToken = 10
    const useCase = new LogoutUseCase(mockArsp)
    // @ts-expect-error
    await expect(useCase.execute({ refreshToken: refreshToken })).rejects.toThrow("DELETE_AUTHENTICATION_USE_CASE.PAYLOAD_NOT_MEET_DATA_TYPE_SPECIFICATION")
  })

  it("should throw error if refreshToken is null", async () => {
    const refreshToken = null
    const useCase = new LogoutUseCase(mockArsp)
    // @ts-expect-error
    await expect(useCase.execute({ refreshToken: refreshToken })).rejects.toThrow("DELETE_AUTHENTICATION_USE_CASE.NOT_CONTAIN_REFRESH_TOKEN")
  })

  it("Should orchestrating", async () => {
    const refreshToken = "actualRefreshToken"
    mockArsp.deleteToken = jest.fn().mockImplementation(() => Promise.resolve())
    mockArsp.checkAvailabilityToken = jest.fn().mockImplementation(() => Promise.resolve())
    const useCase = new LogoutUseCase(mockArsp)
    await useCase.execute({ refreshToken })
    expect(mockArsp.deleteToken).toHaveBeenCalledWith(refreshToken)
    expect(mockArsp.checkAvailabilityToken).toHaveBeenCalledWith(refreshToken)
  })
})
