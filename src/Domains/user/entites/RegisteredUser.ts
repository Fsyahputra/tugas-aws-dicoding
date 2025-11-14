import { RegisteredUserPayload } from "./type";
import {
  checkNull,
  checkPayloadProperties,
  checkType,
} from "../../../Commons/Util";

class RegisteredUser {
  public id: string;
  public username: string;
  public fullname: string;
  private nullPayload: RegisteredUserPayload = {
    fullname: "",
    id: "",
    username: "",
  };
  constructor(p: RegisteredUserPayload) {
    this.verrifyPayload({ ...this.nullPayload, ...p });
    this.fullname = p.fullname;
    this.username = p.username;
    this.id = p.id;
  }

  private verrifyPayload(p: RegisteredUserPayload) {
    checkPayloadProperties(
      checkNull,
      p,
      "REGISTERED_USER.NOT_CONTAIN_NEEDED_PROPERTY",
    );
    checkPayloadProperties(
      checkType,
      p,
      "REGISTERED_USER.NOT_MEET_DATA_TYPE_SPECIFICATION",
    );
  }
}

export default RegisteredUser;
