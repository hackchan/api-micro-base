import { Permission } from "@domain/entities/Permissions";
import { IReader } from "../base/IReader";

export interface IPermissionReader extends IReader<Permission> {
  findByName(name: string): Promise<Permission | null>;
  findByCategory(category: string): Promise<Permission[]>;
}
