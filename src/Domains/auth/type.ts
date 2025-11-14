export type AddTokenRT = { id: string };

export interface AuthRepositoryIF {
  addToken(payload: AddTokenPayload): Promise<AddTokenRT>;
  checkAvailabilityToken(token: string): Promise<void>;
  deleteToken(token: string): Promise<void>;
}

export type AddTokenPayload = {
  token: string;
  userId: string;
};
