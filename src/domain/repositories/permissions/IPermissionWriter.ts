import { Permission } from "@domain/entities/Permissions";
import { IWriter } from "../base/IWriter";

export interface IPermissionWriter extends IWriter<Permission> {}
