import RegisterUser from "../RegisterUser";
import { RegisterUserPayload } from "../type";

const generateBadUsername = (): string => {
  let usrName: string = "";
  for (let i = 0; i < 100; i++) {
    usrName += "a";
  }
  return usrName;
};

describe("a Register User Entities", () => {
  it("Should throw err if required data isnt provided", () => {
    const badPayload: Partial<RegisterUserPayload> = {
      fullname: "fadhil",
      password: "goodPassword",
      username: "fadhil",
    };
    try {
      // @ts-expect-error
      new RegisterUser(badPayload);
    } catch (err: unknown) {
      const e = err as Error;
      expect(e.message).toBe("REGISTER_USER.NOT_CONTAIN_NEEDED_PROPERTY");
    }
  });

  it("Should throw err if data type does not meet criteria", () => {
    const badPayload: Omit<RegisterUserPayload, "fullname"> & {
      fullname: number;
    } = {
      fullname: 10,
      password: "badPassword",
      username: "Muhhammad Fadhil Syahputra",
    };
    try {
      // @ts-expect-error
      new RegisterUser(badPayload);
    } catch (err: unknown) {
      const e = err as Error;
      expect(e.message).toBe("REGISTER_USER.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }
  });

  it("Should throw err if username char length greater than 50", () => {
    const badPayload: RegisterUserPayload = {
      fullname: "Muhammad Fadhil Syahputra",
      password: "goodPassword",
      username: generateBadUsername(),
    };
    try {
      new RegisterUser(badPayload);
    } catch (err: unknown) {
      const e = err as Error;
      expect(e.message).toBe("REGISTER_USER.USERNAME_LIMIT_CHAR");
    }
  });

  it("Should return Register User Entities", () => {
    const goodPayload: RegisterUserPayload = {
      fullname: "Muhammad Fadhil Syahputra",
      password: "goodPassword",
      username: "fadhil123",
    };

    const usr = new RegisterUser(goodPayload);
    expect(usr).toBeInstanceOf(RegisterUser);
  });

  it("Should throw err if username contain restricted character", () => {

    const badPayload: RegisterUserPayload = {
      fullname: "Muhammad Fadhil Syahputra",
      password: "goodPassword",
      username: "fadhil123_.@test"
    };
    expect(() => { new RegisterUser(badPayload) }).toThrow("REGISTER_USER.USERNAME_CONTAIN_RESTRICTED_CHARACTER")
  })
});
