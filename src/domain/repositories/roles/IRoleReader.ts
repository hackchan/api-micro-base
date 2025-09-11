import { IReader } from "@domain/repositories/base/IReader";
import { Role } from "@domain/entities/Role";
export interface IRoleReader extends IReader<Role> {
  findByName(name: string): Promise<Role | null>;
  findByPermission(permission: string): Promise<Role[]>;
}
