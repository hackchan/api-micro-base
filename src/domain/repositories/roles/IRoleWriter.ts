import { Role } from "@domain/entities/Role";
import { IWriter } from "@domain/repositories/base/IWriter";

export interface IRoleWriter extends IWriter<Role> {
  addPermission(roleId: string, permissionId: string): Promise<void>;
  removePermission(roleId: string, permissionId: string): Promise<void>;
}
