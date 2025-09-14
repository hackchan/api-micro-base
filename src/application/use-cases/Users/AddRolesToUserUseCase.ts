import { IUserRepository } from "@domain/repositories/users/IUserRepository";
import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { AppError } from "@errors/AppError";
import { UserDTO } from "@domain/dtos/UserDTOs";
import { UserMapper } from "@infrastructure/mappers/UserMapper";

export class AddRolesToUserUseCase {
  constructor(
    private userRepository: IUserRepository,
    private roleRepository: IRoleRepository
  ) {}

  async execute(userId: string, roleIds: string[]): Promise<UserDTO> {
    if (!userId) {
      throw new AppError(
        "El parámetro userId es requerido",
        400,
        "USER_ID_REQUIRED"
      );
    }
    // 1. Validar que el usuario existe
    console.log("AddRolesToUserUseCase ejecutándose con:", {
      userId,
      roleIds,
    });
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new AppError("Usuario no encontrado", 404, "USER_NOT_FOUND");
    }
    console.log("user:", user);

    // 2. Validar que los roles existen
    const roles = [];
    for (const roleId of roleIds) {
      const role = await this.roleRepository.findById(roleId);
      if (!role) {
        throw new AppError(
          `Rol con ID ${roleId} no encontrado`,
          404,
          "ROLE_NOT_FOUND"
        );
      }
      roles.push(role);
    }

    // 3. Agregar roles al usuario (evitando duplicados)
    const currentRoleIds = new Set(user.roles.map((role) => role.id));
    const newRoles = roles.filter((role) => !currentRoleIds.has(role.id));

    if (newRoles.length === 0) {
      throw new AppError(
        "El usuario ya tiene todos los roles especificados",
        400,
        "ROLES_ALREADY_ASSIGNED"
      );
    }

    user.roles = [...user.roles, ...newRoles];

    // 4. Persistir los cambios
    await this.userRepository.update(user);

    // 5. Recargar el usuario actualizado
    const updatedUser = await this.userRepository.findById(userId);
    if (!updatedUser) {
      throw new AppError(
        "Usuario no encontrado después de actualizar",
        404,
        "USER_NOT_FOUND_AFTER_UPDATE"
      );
    }

    // 6. Devolver el DTO
    return UserMapper.toDTO(updatedUser);
  }
}
