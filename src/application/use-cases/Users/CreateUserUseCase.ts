// src/application/use-cases/CreateUserUseCase.ts
import { IUserRepository } from "@domain/repositories/users/IUserRepository";
import { UserDTO, CreateUserDTO } from "@domain/dtos/UserDTOs";
import { AppError } from "@errors/AppError";
import { User } from "@domain/entities/User";
import { Role } from "@domain/entities/Role";
import crypto from "node:crypto";
import bcrypt from "bcrypt";

export class CreateUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(request: CreateUserDTO): Promise<UserDTO> {
    // 1️⃣ Validación de negocio: email único
    const exists = await this.userRepository.existsByEmail(request.email);
    if (exists) {
      throw new AppError(
        "El correo ya está registrado",
        400,
        "EMAIL_ALREADY_EXISTS"
      );
    }

    const passwordHash = await bcrypt.hash(request.password, 10);

    // 2️⃣ Creamos entidad de dominio User
    const user = new User(
      crypto.randomUUID(), // 👈 genera ID
      request.username,
      request.email,
      passwordHash, // en un caso real, debería venir hasheado desde un servicio
      request.firstName,
      request.lastName,
      true, // isActive
      false, // isLocked
      0, // failedLoginAttempts
      false, // twoFactorEnabled
      new Date(),
      new Date(),
      undefined,
      [] // roles (se podrían mapear después con RoleEntities)
    );

    // 3️⃣ Persistir en repositorio
    const created = await this.userRepository.create(user);

    // 4️⃣ Transformar a DTO (sin passwordHash)
    return {
      id: created.id,
      username: created.username,
      email: created.email,
      fullName: `${created.firstName} ${created.lastName}`,
      roles: created.roles.map((role: Role) => role.name),
      isActive: created.isActive,
      lastLoginAt: created.lastLoginAt,
    };
  }
}
