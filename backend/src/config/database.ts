import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Use SQLite for testing, PostgreSQL for development/production
const useSQLite = process.env.NODE_ENV === "test" || !process.env.DB_HOST;

const sequelize = useSQLite
  ? new Sequelize({
      dialect: "sqlite",
      storage: ":memory:",
      logging: false,
    })
  : new Sequelize({
      dialect: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "5432"),
      database: process.env.DB_NAME || "sweet_shop",
      username: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "",
      logging: process.env.NODE_ENV === "development" ? console.log : false,
    });

export default sequelize;
