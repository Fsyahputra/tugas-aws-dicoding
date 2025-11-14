export type ResType<T = any> = {
  status: "fail" | "success"
  data?: T
}
