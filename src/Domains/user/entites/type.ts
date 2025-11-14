export type usernameType = {
  username: string;
};

export type UserLoginPayload = usernameType & {
  password: string;
};

export type RegisterUserPayload = UserLoginPayload & {
  fullname: string;
};

export type RegisteredUserPayload = usernameType & {
  fullname: string;
  id: string;
};
