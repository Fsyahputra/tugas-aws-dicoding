export type RegisterUseCasePayload = {
  username: string
  password: string
  fullname: string
}


export type LoginUseCasePayload = {
  username: string
  password: string
}


export type LogoutUseCasePayload = {
  refreshToken: string
}

export type RefreshAuthUseCasePayload = {
  refreshToken: string
}
