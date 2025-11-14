import ClientError from "../ClientError"

describe("a clientError test", () => {
  it("Should return clientError instansce", () => {
    const clientErr = new ClientError("test")
    expect(clientErr).toBeInstanceOf(ClientError)
  })
})
