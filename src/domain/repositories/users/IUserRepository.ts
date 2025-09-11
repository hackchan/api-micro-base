import { IUserReader } from "./IuserReader";
import { IUserWriter } from "./IUserWriter";
import { IExists } from "../base/IExists";

export interface IUserRepository extends IUserReader, IUserWriter, IExists {
  existsByEmail(email: string): Promise<boolean>;
  existsByUsername(username: string): Promise<boolean>;
}
