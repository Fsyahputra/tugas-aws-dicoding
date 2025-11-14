import { Pool, QueryConfig } from "pg";
import { UserRepositoryIF } from "../../Domains/user/type";
import { IdGeneratorIF } from "../../Applications/idGenetator";
import { RegisterUserPayload } from "../../Domains/user/entites/type";
import NotFoundError from "../../Commons/NotFoundError";
import InvariantError from "../../Commons/InvariantError";
import RegisteredUser from "../../Domains/user/entites/RegisteredUser";

const tableName: string = "users";
const queryText = {
  addUser: `INSERT INTO ${tableName} (id, username, password, fullname) VALUES ($1, $2, $3, $4) RETURNING id, username, fullname`,
  getIdByUsername: `SELECT id FROM ${tableName} WHERE username = $1`,
  getPasswordByUsername: `SELECT password FROM ${tableName} WHERE username = $1`,
  checkUsername: `SELECT id FROM ${tableName} WHERE username = $1`,
};

class UserRepository implements UserRepositoryIF {
  private pool: Pool;
  private idGen: IdGeneratorIF;
  constructor(pool: Pool, idGen: IdGeneratorIF) {
    this.pool = pool;
    this.idGen = idGen;
  }

  public async addUser(registerUser: RegisterUserPayload): Promise<RegisteredUser> {
    const { username, fullname, password } = registerUser;
    const id = this.idGen.generateId();
    const query: QueryConfig = {
      text: queryText.addUser,
      values: [id, username, password, fullname],
    };
    const result = await this.pool.query(query);
    return new RegisteredUser({ ...result.rows[0] })
  }

  public async getIdByUsername(username: string): Promise<string> {
    const query: QueryConfig = {
      text: queryText.getIdByUsername,
      values: [username],
    };
    const result = await this.pool.query(query);
    if (result.rows.length === 0) {
      throw new NotFoundError("user tidak ditemukan");
    }
    return result.rows[0].id;
  }

  public async getPasswordByUsername(username: string): Promise<string> {
    const query: QueryConfig = {
      text: queryText.getPasswordByUsername,
      values: [username],
    };
    const result = await this.pool.query(query);
    if (result.rows.length === 0) {
      throw new NotFoundError("user tidak ditemukan");
    }
    return result.rows[0].password;
  }

  public async verifyAvailableUsername(username: string): Promise<void> {
    const query: QueryConfig = {
      text: queryText.checkUsername,
      values: [username],
    };
    const result = await this.pool.query(query);
    if (result.rows.length !== 0) {
      throw new InvariantError("username tidak tersedia");
    }
  }
}

export default UserRepository;
