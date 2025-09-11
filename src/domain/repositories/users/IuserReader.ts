import { User } from "../../entities/User";
import { IReader } from "../base/IReader";

export interface IUserReader extends IReader<User> {
  // findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  // findAll(): Promise<User[]>;
}
