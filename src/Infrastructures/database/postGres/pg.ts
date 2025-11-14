import { loadEnv } from "../../utils";
loadEnv();
import { Pool, PoolConfig } from "pg";

const config: PoolConfig = {
  password: process.env.DB_PASSWORD!,
  user: process.env.DB_USER!,
  port: Number(process.env.DB_PORT!),
  database: process.env.DB_NAME!,
  host: process.env.DB_HOST!,
};

export const newPool = (): Pool => {
  return new Pool(config);
};
const pool = newPool();
export default pool;
