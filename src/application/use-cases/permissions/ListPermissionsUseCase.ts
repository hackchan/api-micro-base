// src/application/use-cases/permissions/ListPermissionsUseCase.ts
import { PermissionDTO } from "@domain/dtos/PermissionDTOs";
import { IPermissionRepository } from "@domain/repositories/permissions/IPermissionRepository";

export class ListPermissionsUseCase {
  constructor(private permissionRepository: IPermissionRepository) {}

  async execute(): Promise<PermissionDTO[]> {
    const permissions = await this.permissionRepository.findAll();
    return permissions.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      category: p.category,
    }));
  }
}
