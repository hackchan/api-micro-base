// src/infrastructure/mappers/RoleMapper.ts
import { Role } from "@domain/entities/Role";
import { RoleEntity } from "@infrastructure/database/entities/RoleEntity";
import { RoleDTO } from "@domain/dtos/RoleDTOs";
import { PermissionMapper } from "./PermissionMapper";

export class RoleMapper {
  /**
   * De Persistence (TypeORM) → Domain
   */
  static toDomain(entity: RoleEntity): Role {
    const permissions = (entity.permissions || []).map((permissionEntity) =>
      PermissionMapper.toDomain(permissionEntity)
    );
    return new Role(
      entity.id,
      entity.name,
      entity.description,
      permissions,
      entity.createdAt,
      entity.updatedAt
    );
  }

  /**
   * De Domain → Persistence (TypeORM)
   */
  static toPersistence(role: Role): RoleEntity {
    const entity = new RoleEntity();

    entity.id = role.id;
    entity.name = role.name;
    entity.description = role.description;
    entity.permissions = (role.permissions || []).map((permission) =>
      PermissionMapper.toPersistence(permission)
    );

    return entity;
  }

  /**
   * De Domain → DTO (lo que devuelves al cliente)
   */
  // static toDTO(role: Role): RoleDTO {
  //   return {
  //     id: role.id,
  //     name: role.name,
  //     description: role.description,
  //     permissions: role.permissions,

  //     // permissions: (role.permissions || []).map((permission) => permission.id),
  //   };
  // }

  /**
   * De Domain → DTO simplificado (solo info básica)
   */
  static toSimpleDTO(role: Role): {
    id: string;
    name: string;
    description?: string;
  } {
    return {
      id: role.id,
      name: role.name,
      description: role.description,
    };
  }
}
