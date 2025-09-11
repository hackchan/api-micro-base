// src/application/use-cases/permissions/CreatePermissionUseCase.ts
import {
  CreatePermissionDTO,
  PermissionDTO,
} from "@domain/dtos/PermissionDTOs";
import { Permission } from "@domain/entities/Permissions";
import { IPermissionRepository } from "@domain/repositories/permissions/IPermissionRepository";
import { AppError } from "@errors/AppError";
import crypto from "node:crypto";

export class CreatePermissionUseCase {
  constructor(private permissionRepository: IPermissionRepository) {}

  async execute(request: CreatePermissionDTO): Promise<PermissionDTO> {
    const exists = await this.permissionRepository.existsByName(request.name);
    if (exists) {
      throw new AppError(
        "El permiso ya existe",
        400,
        "PERMISSION_ALREADY_EXISTS"
      );
    }

    const permission = new Permission(
      crypto.randomUUID(),
      request.name,
      request.description,
      request.category
    );

    const created = await this.permissionRepository.create(permission);

    return {
      id: created.id,
      name: created.name,
      description: created.description,
      category: created.category,
    };
  }
}
