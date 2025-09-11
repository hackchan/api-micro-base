import { IUserRepository } from "@domain/repositories/users/IUserRepository";
import { UpdateUserDTO, UserDTO } from "@domain/dtos/UserDTOs";
import { AppError } from "@errors/AppError";
import { Role } from "@domain/entities/Role";
import bcrypt from "bcrypt";

export class UpdateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(id: string, data: UpdateUserDTO): Promise<UserDTO> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError("Usuario no encontrado", 404, "USER_NOT_FOUND", {
        id,
      });
    }

    // Actualizamos campos permitidos
    if (typeof data.email === "string") user.email = data.email;
    if (typeof data.firstName === "string") user.firstName = data.firstName;
    if (typeof data.lastName === "string") user.lastName = data.lastName;
    if (typeof data.isActive === "boolean") user.isActive = data.isActive;
    if (typeof data.isLocked === "boolean") user.isLocked = data.isLocked;

    if (data.password) {
      user.passwordHash = await bcrypt.hash(data.password, 10);
    }

    if (Array.isArray(data.roles)) {
      user.roles = data.roles.map((rId) => new Role(rId, ""));
    }

    user.updatedAt = new Date();

    await this.userRepository.update(user);

    // recargar para tener roles resueltos (opcional)
    const updated = await this.userRepository.findById(id);
    if (!updated) {
      throw new AppError(
        "Usuario no encontrado tras actualizar",
        404,
        "USER_NOT_FOUND"
      );
    }

    return {
      id: updated.id,
      username: updated.username,
      email: updated.email,
      fullName: `${updated.firstName} ${updated.lastName}`,
      roles: updated.roles?.map((r) => r.name),
      isActive: updated.isActive,
      lastLoginAt: updated.lastLoginAt,
    };
  }
}
