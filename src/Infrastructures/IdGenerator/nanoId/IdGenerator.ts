import { IdGeneratorIF } from "../../../Applications/idGenetator";
import { nanoid } from "nanoid";

class IdGenerator implements IdGeneratorIF {
  private generator: typeof nanoid;
  constructor(generator: typeof nanoid) {
    this.generator = generator;
  }

  generateId(): string {
    return this.generator();
  }
}

export default IdGenerator;
