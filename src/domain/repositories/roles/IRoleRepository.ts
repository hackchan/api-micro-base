// src/domain/repositories/roles/IRoleRepository.ts
import { IRoleReader } from "./IRoleReader";
import { IRoleWriter } from "./IRoleWriter";
import { IExists } from "../base/IExists";

export interface IRoleRepository extends IRoleReader, IRoleWriter, IExists {
  existsByName(name: string): Promise<boolean>;
}
