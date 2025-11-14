import NewAuth from "../NewAuth";
import { NewAuthPayload } from "../type";

describe("a NewAuth entities", () => {
  it("should throw an error if payload not contain needed property", () => {
    const badPayload: Partial<NewAuthPayload> = {
      accessToken: "BAD_TOKEN",
    };
    //@ts-expect-error
    expect(() => new NewAuth(badPayload)).toThrow(
      "NEW_AUTH.NOT_CONTAIN_NEEDED_PROPERTY",
    );
  });

  it("should throw an error if payload data type  is not meet spesification", () => {
    const badPayload = {
      accessToken: 10,
      refreshToken: 15,
    };

    //@ts-expect-error
    expect(() => new NewAuth(badPayload)).toThrow(
      "NEW_AUTH.NOT_MEET_DATA_TYPE_SPECIFICATION",
    );
  });

  it("should return NewAuth if payload correct", () => {
    const goodPayload: NewAuthPayload = {
      accessToken: "Hello World",
      refreshToken: "Hai"
    }
    const newAuth = new NewAuth(goodPayload)
    expect(newAuth).toBeInstanceOf(NewAuth)
  })
});
