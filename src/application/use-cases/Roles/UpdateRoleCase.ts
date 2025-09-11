import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { UpdateRoleDTO, RoleDTO } from "@domain/dtos/RoleDTOs";
import { Role } from "@domain/entities/Role";
import { AppError } from "@errors/AppError";

export class UpdateRoleCase {
  constructor(private readonly roleRepository: IRoleRepository) {}

  async execute(id: string, data: UpdateRoleDTO): Promise<RoleDTO> {
    //1.validar que el rol exista
    const existingRole = await this.roleRepository.findById(id);
    if (!existingRole) {
      throw new AppError("Rol no encontrado", 404, "ROLE_NOT_FOUND", { id });
    }

    //2.validar que el nombre no esté en uso por otro rol
    if (data.name && data.name !== existingRole.name) {
      const roleWithSameName = await this.roleRepository.existsByName(
        data.name
      );
      if (roleWithSameName) {
        throw new AppError(
          "Ya existe un rol con ese nombre",
          400,
          "ROLE_NAME_ALREADY_EXISTS"
        );
      }
    }

    if (data.name) existingRole.name = data.name;
    if (data.description !== undefined)
      existingRole.description = data.description;
    existingRole.updatedAt = new Date();

    // 5. Persistir los cambios
    await this.roleRepository.update(existingRole);

    // 6. Recargar el rol actualizado para obtener los datos frescos
    const updatedRole = await this.roleRepository.findById(id);
    if (!updatedRole) {
      throw new AppError(
        "Rol no encontrado después de actualizar",
        404,
        "ROLE_NOT_FOUND_AFTER_UPDATE"
      );
    }

    // 7. Devolver el DTO
    return {
      id: updatedRole.id,
      name: updatedRole.name,
      description: updatedRole.description,
      permissions: updatedRole.permissions.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        category: p.category,
      })),
      createdAt: updatedRole.createdAt,
      updatedAt: updatedRole.updatedAt,
    };
  }
}
