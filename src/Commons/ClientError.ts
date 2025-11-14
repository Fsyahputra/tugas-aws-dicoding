class ClientError extends Error {
  private statusCode: number;
  constructor(message: string, code: number = 400) {
    super(message);
    this.statusCode = code;
    this.name = "ClientError";
  }
}

export default ClientError;
