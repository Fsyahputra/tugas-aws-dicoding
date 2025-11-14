import { IdGeneratorIF } from "../../Applications/idGenetator";
import InvariantError from "../../Commons/InvariantError";
import NotFoundError from "../../Commons/NotFoundError";
import {
  AddTokenPayload,
  AddTokenRT,
  AuthRepositoryIF,
} from "../../Domains/auth/type";
import { Pool, QueryConfig } from "pg";

const tokenTable: string = "token";
const queryTexts = {
  addToken: `INSERT INTO ${tokenTable} (id, user_id, refresh_token) VALUES ($1, $2, $3) RETURNING id`,
  deleteToken: `DELETE FROM ${tokenTable} WHERE refresh_token = $1`,
  checkToken: `SELECT * FROM ${tokenTable} WHERE refresh_token = $1`,
};
class AuthRepository implements AuthRepositoryIF {
  private pool: Pool;
  private IdGen: IdGeneratorIF;

  constructor(pool: Pool, IdGenerator: IdGeneratorIF) {
    this.pool = pool;
    this.IdGen = IdGenerator;
  }

  public async addToken(payload: AddTokenPayload): Promise<AddTokenRT> {
    const id = this.IdGen.generateId();
    const query: QueryConfig = {
      text: queryTexts.addToken,
      values: [id, payload.userId, payload.token],
    };
    const result = await this.pool.query(query);
    return result.rows[0];
  }

  public async deleteToken(token: string): Promise<void> {
    const query: QueryConfig = {
      text: queryTexts.deleteToken,
      values: [token],
    };
    await this.pool.query(query);
  }

  public async checkAvailabilityToken(token: string): Promise<void> {
    const query: QueryConfig = {
      text: queryTexts.checkToken,
      values: [token],
    };
    const result = await this.pool.query(query);
    if (result.rows.length === 0) {
      throw new NotFoundError("refresh token tidak ditemukan di database");
    }
  }
}

export default AuthRepository;
