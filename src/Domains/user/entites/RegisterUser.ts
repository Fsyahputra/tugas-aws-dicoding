import {
  checkNull,
  checkPayloadProperties,
  checkType,
} from "../../../Commons/Util";
import { RegisterUserPayload } from "./type";

class RegisterUser {
  public username: string;
  public password: string;
  public fullname: string;
  private nullPayload: RegisterUserPayload = {
    fullname: "",
    password: "",
    username: "",
  };

  constructor(payload: RegisterUserPayload) {
    this.verifyPayload({ ...this.nullPayload, ...payload });
    this.username = payload.username;
    this.password = payload.password;
    this.fullname = payload.fullname;
  }

  private verifyPayload(payload: RegisterUserPayload): void {
    checkPayloadProperties(
      checkNull,
      payload,
      "REGISTER_USER.NOT_CONTAIN_NEEDED_PROPERTY",
    );
    checkPayloadProperties(
      checkType,
      payload,
      "REGISTER_USER.NOT_MEET_DATA_TYPE_SPECIFICATION",
    );
    if (payload.username.length > 50) {
      throw new Error("REGISTER_USER.USERNAME_LIMIT_CHAR");
    }
    if (!payload.username.match(/^[\w]+$/)) {
      throw new Error("REGISTER_USER.USERNAME_CONTAIN_RESTRICTED_CHARACTER");
    }
  }
}

export default RegisterUser;
