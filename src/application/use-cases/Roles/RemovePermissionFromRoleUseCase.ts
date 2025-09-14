// src/application/use-cases/roles/RemovePermissionFromRoleUseCase.ts
import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { IPermissionRepository } from "@domain/repositories/permissions/IPermissionRepository";
import { AppError } from "@errors/AppError";
import { RoleDTO } from "@domain/dtos/RoleDTOs";
import { RoleMapper } from "@infrastructure/mappers/RoleMapper";

export class RemovePermissionFromRoleUseCase {
  constructor(
    private roleRepository: IRoleRepository,
    private permissionRepository: IPermissionRepository
  ) {}

  async execute(roleId: string, permissionId: string): Promise<RoleDTO> {
    console.log("Executing RemovePermissionFromRoleUseCase with", {
      roleId,
      permissionId,
    });
    const role = await this.roleRepository.findById(roleId);
    if (!role) {
      throw new AppError("Rol no encontrado", 404, "ROLE_NOT_FOUND");
    }

    const permission = await this.permissionRepository.findById(permissionId);
    if (!permission) {
      throw new AppError("Permiso no encontrado", 404, "PERMISSION_NOT_FOUND");
    }

    // Verificar si el rol tiene el permiso
    if (!role.permissions.some((p) => p.id === permissionId)) {
      throw new AppError(
        "El rol no tiene este permiso",
        400,
        "PERMISSION_NOT_ASSIGNED"
      );
    }

    // Remover el permiso del rol
    role.permissions = role.permissions.filter((p) => p.id !== permissionId);

    // Persistir los cambios
    await this.roleRepository.update(role);

    // Recargar el rol actualizado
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
