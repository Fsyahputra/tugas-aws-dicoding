import { nanoid } from "nanoid"
import pool, { newPool } from "../../database/postGres/pg"
import IdGenerator from "../../IdGenerator/nanoId/IdGenerator"
import AuthRepository from "../AuthRepositoryPostgres"
import { registerUser } from "./UserRepositoryPostgres.test"


const idGenerator = new IdGenerator(nanoid)
const service = new AuthRepository(pool, idGenerator)
const testPool = newPool()
beforeEach(async () => {
  await testPool.query("TRUNCATE TABLE token RESTART IDENTITY CASCADE")
  await testPool.query("TRUNCATE TABLE users RESTART IDENTITY CASCADE")
})

afterAll(async () => {
  try {
    await testPool.end()
    await pool.end()
  } catch {
    return
  }
})

describe("A AuthRepository test", () => {
  describe("addToken", () => {
    it("should add token", async () => {
      const usrId = await registerUser()
      await expect(service.addToken({
        token: "new token",
        userId: usrId
      })
      ).resolves.not.toThrow()
      const res = await testPool.query(
        "SELECT * FROM token WHERE user_id = $1",
        [usrId]
      );
      expect(res.rows[0].id).toBeDefined()
      expect(res.rows[0].user_id).toBe(usrId)
    })
  })

  describe("deleteToken", () => {
    it("should delete token", async () => {
      const usrId = await registerUser()
      const res = await testPool.query("INSERT INTO token (id, user_id, refresh_token) VALUES ($1, $2, $3) RETURNING id, user_id",
        ["testid", usrId, "refresToken"]
      )
      expect(res.rows[0].id).toBeDefined()
      expect(res.rows[0].user_id).toBe(usrId)
      await service.deleteToken("refresToken")
      const res2 = await testPool.query("SELECT * FROM token WHERE refresh_token = $1",
        ["refresToken"])
      expect(res2.rows.length).toBe(0)
    })
  })

  describe("checkAvailabilityToken", () => {
    it("should throw err if refresh token did not exist in database", async () => {
      await expect(service.checkAvailabilityToken("notExistToken")).rejects.toThrow("refresh token tidak ditemukan di database")
    })
    it("should not throw err if token exist", async () => {
      const usrId = await registerUser()
      await testPool.query("INSERT INTO token (id, user_id, refresh_token) VALUES ($1, $2, $3) RETURNING id, user_id",
        ["testid", usrId, "refresToken"]
      )
      await expect(service.checkAvailabilityToken("refresToken")).resolves.not.toThrow()
    })
  })

})
