import {
  AddTokenPayload,
  AddTokenRT,
  AuthRepositoryIF,
} from "./type";

class AbstractAuthRepository implements AuthRepositoryIF {
  async addToken(_: AddTokenPayload): Promise<AddTokenRT> {
    throw new Error("AUTHENTICATION_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async checkAvailabilityToken(_: string): Promise<void> {
    throw new Error("AUTHENTICATION_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async deleteToken(_: string): Promise<void> {
    throw new Error("AUTHENTICATION_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

export default AbstractAuthRepository;
