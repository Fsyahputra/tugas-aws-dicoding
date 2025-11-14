import { config } from "dotenv";
import path from 'path'
export const loadEnv = () => {
  const p = path.resolve(__dirname, "../../.env.dev")
  config({
    path: p,
  });
};
