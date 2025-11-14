import { loadEnv } from "../../utils";
loadEnv();
import { nanoid } from "nanoid";
import pool, { newPool } from "../../database/postGres/pg";
import IdGenerator from "../../IdGenerator/nanoId/IdGenerator";
import UserRepository from "../UserRepositoryPostgres";
import { RegisterUseCasePayload } from "../../../Applications/use_case/type";
import { QueryConfig } from "pg";
import RegisteredUser from "../../../Domains/user/entites/RegisteredUser";

const testPool = newPool();
export const getUserById = async (id: string): Promise<RegisterUseCasePayload> => {
  const query: QueryConfig = {
    text: "SELECT * FROM users WHERE id = $1",
    values: [id],
  };
  const result = await testPool.query(query);
  return result.rows[0];
};

export const generateUserPayload = (
  ovr: Partial<RegisterUseCasePayload> = {},
): RegisterUseCasePayload => {
  return {
    fullname: "Muhammad Fadhil Syahputra",
    password: "8phtnsf7",
    username: "fadhil syahputra",
    ...ovr,
  };
};

export const registerUser = async (
  ovr: Partial<RegisterUseCasePayload> = {},
): Promise<string> => {
  const id = nanoid();
  const payload = generateUserPayload(ovr);
  const { fullname, password, username } = payload;
  const query: QueryConfig = {
    text: "INSERT INTO users (id, username, password, fullname) VALUES ($1, $2, $3, $4)",
    values: [id, username, password, fullname],
  };
  await testPool.query(query);
  return id;
};

beforeEach(async () => {
  await testPool.query("TRUNCATE TABLE users RESTART IDENTITY CASCADE");
});
const service = new UserRepository(pool, new IdGenerator(nanoid));


afterAll(async () => {
  await testPool.end()
  await pool.end()
})
describe("A userRepository test", () => {
  it("Should create user", async () => {
    const payload = generateUserPayload();
    const p = await service.addUser(payload);
    expect(p.id).toBeDefined();
    expect(p).toBeInstanceOf(RegisteredUser)
    const user = await getUserById(p.id);
    expect(user.password).toBe(payload.password);
    expect(user.fullname).toBe(payload.fullname);
    expect(user.username).toBe(payload.username);
  });

  describe("getIdByUsername", () => {
    it("Should return id", async () => {
      const payload = generateUserPayload();
      const realId = await registerUser(payload);
      const id = await service.getIdByUsername(payload.username);
      expect(id).toBeDefined();
      expect(id).toBe(realId);
    });
    it("Should throw err if user did not exists", async () => {
      const invalidUsername = "invalidUsername";
      await expect(service.getIdByUsername(invalidUsername)).rejects.toThrow(
        "user tidak ditemukan",
      );
    });
  });

  describe("getPasswordByUsername", () => {
    it("Should return password", async () => {
      const payload = generateUserPayload();
      await registerUser(payload);
      const password = await service.getPasswordByUsername(payload.username);
      expect(password).toBeDefined();
      expect(password).toBe(payload.password);
    });
    it("Should throw err if user did not exists", async () => {
      const invalidUsername = "invalidUsername";
      await expect(
        service.getPasswordByUsername(invalidUsername),
      ).rejects.toThrow("user tidak ditemukan");
    });
  });

  describe("verifyAvailableUsername", () => {
    it("Should not throw error if user did not exist", async () => {
      const username = "thisUserDoesntExist";
      await expect(
        service.verifyAvailableUsername(username),
      ).resolves.toBeUndefined();
    });
    it("Should throw err if user exist", async () => {
      const payload = generateUserPayload();
      await registerUser(payload);
      await expect(
        service.verifyAvailableUsername(payload.username),
      ).rejects.toThrow("username tidak tersedia");
    });
  });
});
