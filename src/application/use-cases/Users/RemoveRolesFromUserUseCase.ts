import { IUserRepository } from "@domain/repositories/users/IUserRepository";
import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { AppError } from "@errors/AppError";
import { UserDTO } from "@domain/dtos/UserDTOs";
import { UserMapper } from "@infrastructure/mappers/UserMapper";

export class RemoveRolesFromUserUseCase {
  constructor(
    private userRepository: IUserRepository,
    private roleRepository: IRoleRepository
  ) {}

  async execute(userId: string, roleIds: string[]): Promise<UserDTO> {
    // 1. Validar que el usuario existe
    console.log("RemoveRolesFromUserUseCase ejecutándose con:", {
      userId,
      roleIds,
    });
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new AppError("Usuario no encontrado", 404, "USER_NOT_FOUND");
    }

    // 2. Validar que los roles existen (opcional, pero recomendado)
    for (const roleId of roleIds) {
      const role = await this.roleRepository.findById(roleId);
      if (!role) {
        throw new AppError(
          `Rol con ID ${roleId} no encontrado`,
          404,
          "ROLE_NOT_FOUND"
        );
      }
    }

    // 3. Remover roles del usuario
    const initialRoleCount = user.roles.length;
    user.roles = user.roles.filter((role) => !roleIds.includes(role.id));

    if (user.roles.length === initialRoleCount) {
      throw new AppError(
        "El usuario no tiene ninguno de los roles especificados",
        400,
        "ROLES_NOT_ASSIGNED"
      );
    }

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
