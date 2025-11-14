import RegisteredUser from "../RegisteredUser";
import { RegisteredUserPayload } from "../type";

describe("a RegisteredUser entities", () => {
  it("should throw error when payload did not contain needed property", () => {
    const BadPayload: Partial<RegisteredUserPayload> = {
      fullname: "Muhammad Fadhil Syahputra",
      id: "invalid Id",
    };
    try {
      // @ts-expect-error
      new RegisteredUser(BadPayload);
    } catch (err: unknown) {
      const e = err as Error;
      expect(e.message).toBe("REGISTERED_USER.NOT_CONTAIN_NEEDED_PROPERTY");
    }
  });
  it("should throw error when payload meet data type specification", () => {
    const BadPayload: Partial<Omit<RegisteredUserPayload, "fullname">> & {
      fullname: number;
    } = {
      fullname: 10,
      username: "fadhil",
      id: "invalid Id",
    };
    try {
      // @ts-expect-error
      new RegisteredUser(BadPayload);
    } catch (err: unknown) {
      const e = err as Error;
      expect(e.message).toBe(
        "REGISTERED_USER.NOT_MEET_DATA_TYPE_SPECIFICATION",
      );
    }
  });
  it("should create registeredUser object correctly", () => {
    const goodPayload: RegisteredUserPayload = {
      fullname: "hello",
      id: "good Id",
      username: "Fadhil",
    };
    const registeredUser = new RegisteredUser(goodPayload);
    expect(registeredUser).toBeInstanceOf(RegisteredUser);
  });
});
