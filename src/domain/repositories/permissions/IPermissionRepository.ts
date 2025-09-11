import { IPermissionReader } from "./IPermissionReader";
import { IPermissionWriter } from "./IPermissionWriter";
import { IExists } from "../base/IExists";

export interface IPermissionRepository
  extends IPermissionReader,
    IPermissionWriter,
    IExists {
  existsByName(name: string): Promise<boolean>;
}
