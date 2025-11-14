import ClientError from "./ClientError";

class AuthorizationError extends ClientError {
  constructor(message: string) {
    super(message, 403);
    this.name = "AuthenticationError";
  }
}

export default AuthorizationError;
