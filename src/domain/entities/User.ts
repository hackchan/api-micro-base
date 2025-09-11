import { Role } from "./Role";
import { EntityBase } from "./EntityBase";

export class User implements EntityBase {
  constructor(
    public readonly id: string,
    public username: string,
    public email: string,
    public passwordHash: string,
    public firstName: string,
    public lastName: string,
    public isActive: boolean,
    public isLocked: boolean,
    public failedLoginAttempts: number,
    public twoFactorEnabled: boolean,
    public createdAt: Date,
    public updatedAt: Date,
    public lastLoginAt?: Date,
    public roles: Role[] = []
  ) {
    // Validaciones básicas de dominio
    // if (!id) throw new Error("User: id es requerido");
    // if (!username || username.trim().length === 0) throw new Error("User: username es requerido");
    // if (!email || !email.includes("@")) throw new Error("User: email inválido");
    // if (!passwordHash || passwordHash.length < 8) throw new Error("User: passwordHash inválido");
    // if (!firstName || firstName.trim().length === 0) throw new Error("User: firstName es requerido");
    // if (!lastName || lastName.trim().length === 0) throw new Error("User: lastName es requerido");
    // if (!createdAt) throw new Error("User: createdAt es requerido");
    // if (!updatedAt) throw new Error("User: updatedAt es requerido");
    // Puedes agregar más validaciones según tu dominio
  }
}
