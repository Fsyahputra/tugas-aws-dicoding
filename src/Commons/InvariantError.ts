import ClientError from "./ClientError";

class InvariantError extends ClientError {
  constructor(msg: string) {
    super(msg, 400);
  }
}

export default InvariantError;
