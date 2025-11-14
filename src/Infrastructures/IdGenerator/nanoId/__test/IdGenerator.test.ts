import { nanoid } from "nanoid";
import IdGenerator from "../IdGenerator";

const service = new IdGenerator(nanoid);

describe("a nanoId id generator test", () => {
  it("Should return a new id", () => {
    const id = service.generateId();
    expect(id).toBeDefined();
  });
  it("Should return a uniq id each time", () => {
    const id = service.generateId();
    const newId = service.generateId();
    if (id === newId) {
      fail();
    }
  });
});
