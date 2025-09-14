import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { IPermissionRepository } from "@domain/repositories/permissions/IPermissionRepository";
import { AppError } from "@errors/AppError";
import { RoleDTO } from "@domain/dtos/RoleDTOs";
import { RoleMapper } from "@infrastructure/mappers/RoleMapper";

export class AddPermissionToRoleUseCase {
  constructor(
    private roleRepository: IRoleRepository,
    private permissionRepository: IPermissionRepository
  ) {}

  async execute(roleId: string, permissionId: string): Promise<RoleDTO> {
    const role = await this.roleRepository.findById(roleId);
    if (!role) {
      throw new AppError("Rol no encontrado", 404, "ROLE_NOT_FOUND");
    }

    const permission = await this.permissionRepository.findById(permissionId);
    if (!permission) {
      throw new AppError("Permiso no encontrado", 404, "PERMISSION_NOT_FOUND");
    }

    if (role.permissions.some((p) => p.id === permissionId)) {
      throw new AppError(
        "El rol ya tiene este permiso",
        400,
        "PERMISSION_ALREADY_EXISTS"
      );
    }

    role.permissions.push(permission);

    await this.roleRepository.update(role);
    const updatedRole = await this.roleRepository.findById(roleId);
    if (!updatedRole) {
      throw new AppError(
        "Rol no encontrado tras actualizar",
        404,
        "ROLE_NOT_FOUND_AFTER_UPDATE"
      );
    }

    return RoleMapper.toDTO(updatedRole);
  }
}
