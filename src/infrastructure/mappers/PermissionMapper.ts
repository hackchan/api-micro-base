import { Permission } from "@domain/entities/Permissions";
import { PermissionEntity } from "@infrastructure/database/entities/PermissionEntity";
import { PermissionDTO } from "@domain/dtos/PermissionDTOs";

export class PermissionMapper {
  static toDomain(entity: PermissionEntity): Permission {
    return new Permission(
      entity.id,
      entity.name,
      entity.description,
      entity.category
    );
  }

  static toPersistence(permission: Permission): PermissionEntity {
    const entity = new PermissionEntity();
    entity.id = permission.id;
    entity.name = permission.name;
    entity.description = permission.description;
    entity.category = permission.category;
    return entity;
  }

  static toDTO(permission: Permission): PermissionDTO {
    return {
      id: permission.id,
      name: permission.name,
      description: permission.description,
      category: permission.category,
    };
  }

  static toSimpleDTO(permission: Permission): {
    id: string;
    name: string;
    category?: string;
  } {
    return {
      id: permission.id,
      name: permission.name,
      category: permission.category,
    };
  }
}
