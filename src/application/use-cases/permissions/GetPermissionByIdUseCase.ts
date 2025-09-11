// src/application/use-cases/permissions/GetPermissionByIdUseCase.ts
import { PermissionDTO } from "@domain/dtos/PermissionDTOs";
import { IPermissionRepository } from "@domain/repositories/permissions/IPermissionRepository";
import { AppError } from "@errors/AppError";

export class GetPermissionByIdUseCase {
  constructor(private permissionRepository: IPermissionRepository) {}

  async execute(id: string): Promise<PermissionDTO> {
    const permission = await this.permissionRepository.findById(id);
    if (!permission) {
      throw new AppError("Permiso no encontrado", 404, "PERMISSION_NOT_FOUND");
    }

    return {
      id: permission.id,
      name: permission.name,
      description: permission.description,
      category: permission.category,
    };
  }
}
