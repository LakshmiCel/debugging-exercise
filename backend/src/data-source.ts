import "reflect-metadata";
import { DataSource } from "typeorm";
import { Todo } from "./entities/Todo";
import "dotenv/config";

console.log(process.env.DB_NAME,process.env.DB_HOST,process.env.DB_PORT,process.env.DB_USER,process.env.DB_PASSWORD );
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "todo_db",
  synchronize: true,
  logging: true,
  entities: [Todo],
});

