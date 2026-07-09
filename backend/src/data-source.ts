import "reflect-metadata";
import { DataSource } from "typeorm";
import { Todo } from "./entities/Todo";
import "dotenv/config";
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "todo_db",
  synchronize: true,
  logging: false,
  entities: [Todo],
});
