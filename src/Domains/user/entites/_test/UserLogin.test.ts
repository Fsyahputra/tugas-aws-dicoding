import { UserLoginPayload } from "../type";
import UserLogin from "../UserLogin";

describe("a UserLogin test", () => {
  it("Should throw err if data not required field", () => {
    const badPayload: Partial<UserLoginPayload> = {
      username: "MuhhammdFadhilSyahputra",
    };
    try {
      // @ts-expect-error
      new UserLogin(badPayload);
    } catch (err: unknown) {
      const e = err as Error;
      expect(e.message).toBe("USER_LOGIN.NOT_CONTAIN_NEEDED_PROPERTY");
    }
  });
  it("Should throw err if data type dont meet criteria", () => {
    const badPayload: Partial<Omit<UserLoginPayload, "username">> & {
      username: number;
    } = {
      username: 12,
      password: "badPassword",
    };
    try {
      // @ts-expect-error
      new UserLogin(badPayload);
    } catch (err: unknown) {
      const e = err as Error;
      expect(e.message).toBe("USER_LOGIN.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }
  });

  it("Should return UserLogin Entities", () => {
    const goodPayload: UserLoginPayload = {
      password: "password",
      username: "username",
    };
    const usr = new UserLogin(goodPayload);
    expect(usr).toBeInstanceOf(UserLogin);
  });
});
