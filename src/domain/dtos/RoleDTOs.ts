import { PermissionDTO } from "./PermissionDTOs";

// src/domain/dtos/RoleDTOs.ts
export interface RoleDTO {
  id: string;
  name: string;
  description?: string;
  permissions: PermissionDTO[];
  createdAt?: Date;
  updatedAt?: Date;
}

// Para crear un rol
export interface CreateRoleDTO {
  name: string;
  description?: string;
  permissions?: string[];
}

// Para actualizar un rol
export interface UpdateRoleDTO {
  name?: string;
  description?: string;
  permissions?: string[];
}
