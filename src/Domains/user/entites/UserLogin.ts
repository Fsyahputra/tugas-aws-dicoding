import { UserLoginPayload } from "./type"
import { checkNull, checkPayloadProperties, checkType } from "../../../Commons/Util"

class UserLogin {
	public password: string
	public username: string
	private nullPayload: UserLoginPayload = {
		password: '',
		username: ''
	}
	constructor(payload: UserLoginPayload) {
		this.verifyPayload({ ...this.nullPayload, ...payload })
		this.password = payload.password
		this.username = payload.username
	}

	private verifyPayload(payload: UserLoginPayload) {
		checkPayloadProperties(checkNull, payload, 'USER_LOGIN.NOT_CONTAIN_NEEDED_PROPERTY')
		checkPayloadProperties(checkType, payload, 'USER_LOGIN.NOT_MEET_DATA_TYPE_SPECIFICATION')
	}
}

export default UserLogin
