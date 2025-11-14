import {
  checkNull,
  checkPayloadProperties,
  checkType,
} from "../../../Commons/Util";
import { NewAuthPayload } from "./type";

class NewAuth {
  public accesToken: string;
  public refreshToken: string;
  private nullPayload: NewAuthPayload = {
    accessToken: "",
    refreshToken: "",
  };

  constructor(p: NewAuthPayload) {
    this.verifyPayload({ ...this.nullPayload, ...p });

    const { accessToken, refreshToken } = p;
    this.accesToken = accessToken;
    this.refreshToken = refreshToken;
  }

  private verifyPayload(p: NewAuthPayload): void {
    checkPayloadProperties(
      checkNull,
      p,
      "NEW_AUTH.NOT_CONTAIN_NEEDED_PROPERTY",
    );
    checkPayloadProperties(
      checkType,
      p,
      "NEW_AUTH.NOT_MEET_DATA_TYPE_SPECIFICATION",
    );
  }
}

export default NewAuth;
