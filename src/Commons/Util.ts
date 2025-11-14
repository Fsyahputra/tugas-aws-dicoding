export function checkPayloadProperties<T extends Record<string, string>>(
  func: (val: string) => boolean,
  payload: T,
  errMsg: string,
): void {
  for (const [_, val] of Object.entries(payload)) {
    if (!func(val)) {
      throw new Error(errMsg);
    }
  }
}

export function checkNull(val: string): boolean {
  if (!val) {
    return false;
  }
  return true;
}

export function checkType(val: string): boolean {
  if (typeof val !== "string") {
    return false;
  }
  return true;
}
