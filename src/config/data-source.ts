import { DataSource } from "typeorm";
import { UserEntity } from "@infrastructure/database/entities/UserEntity";
import { RoleEntity } from "@infrastructure/database/entities/RoleEntity";
import { PermissionEntity } from "@infrastructure/database/entities/PermissionEntity";

console.log("🔧 Environment variables check:");
console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_PORT:", process.env.DB_PORT);
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD:", process.env.DB_PASS);
console.log("DB_NAME:", process.env.DB_NAME);

export const AppDataSource = new DataSource({
  type: "mssql",
  host: process.env.DB_HOST, // 👈 CORREGIDO: era process.env.PORT
  port: parseInt(process.env.DB_PORT || "1433"),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [UserEntity, RoleEntity, PermissionEntity],
  synchronize: false, // Cambia a false en producción
  options: {
    encrypt: false,
  },
});
