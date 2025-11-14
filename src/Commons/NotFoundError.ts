import ClientError from "./ClientError";

class NotFoundError extends ClientError {
  constructor(msg: string) {
    super(msg, 404);
  }
}

export default NotFoundError;
