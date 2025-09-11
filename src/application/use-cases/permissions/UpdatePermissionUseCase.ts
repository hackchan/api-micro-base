// src/application/use-cases/permissions/UpdatePermissionUseCase.ts
import {
  UpdatePermissionDTO,
  PermissionDTO,
} from "@domain/dtos/PermissionDTOs";
import { IPermissionRepository } from "@domain/repositories/permissions/IPermissionRepository";
import { AppError } from "@errors/AppError";

export class UpdatePermissionUseCase {
  constructor(private permissionRepository: IPermissionRepository) {}

  async execute(
    id: string,
    request: UpdatePermissionDTO
  ): Promise<PermissionDTO> {
    const permission = await this.permissionRepository.findById(id);
    if (!permission) {
      throw new AppError("Permiso no encontrado", 404, "PERMISSION_NOT_FOUND");
    }

    // Validar que el nuevo nombre no esté en uso
    if (request.name && request.name !== permission.name) {
      const exists = await this.permissionRepository.existsByName(request.name);
      if (exists) {
        throw new AppError(
          "Ya existe un permiso con ese nombre",
          400,
          "PERMISSION_NAME_ALREADY_EXISTS"
        );
      }
    }

    // Actualizar campos
    if (request.name) permission.name = request.name;
    if (request.description !== undefined)
      permission.description = request.description;
    if (request.category !== undefined) permission.category = request.category;

    await this.permissionRepository.update(permission);

    // Recargar para obtener datos frescos
    const updated = await this.permissionRepository.findById(id);
    if (!updated) {
      throw new AppError(
        "Permiso no encontrado después de actualizar",
        404,
        "PERMISSION_NOT_FOUND_AFTER_UPDATE"
      );
    }

    return {
      id: updated.id,
      name: updated.name,
      description: updated.description,
      category: updated.category,
    };
  }
}
