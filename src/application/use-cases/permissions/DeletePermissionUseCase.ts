// src/application/use-cases/permissions/DeletePermissionUseCase.ts
import { IPermissionRepository } from "@domain/repositories/permissions/IPermissionRepository";
import { AppError } from "@errors/AppError";

export class DeletePermissionUseCase {
  constructor(private permissionRepository: IPermissionRepository) {}

  async execute(id: string): Promise<void> {
    const permission = await this.permissionRepository.findById(id);
    if (!permission) {
      throw new AppError("Permiso no encontrado", 404, "PERMISSION_NOT_FOUND");
    }

    await this.permissionRepository.delete(id);
  }
}
