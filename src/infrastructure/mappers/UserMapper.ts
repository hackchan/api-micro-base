import { User } from "@domain/entities/User";
import { Role } from "@domain/entities/Role";
import { UserEntity } from "@infrastructure/database/entities/UserEntity";
import { RoleEntity } from "@infrastructure/database/entities/RoleEntity";
import { UserDTO } from "@domain/dtos/UserDTOs";

export class UserMapper {
  /**
   * De Persistence (TypeORM) → Domain
   */
  static toDomain(entity: UserEntity): User {
    const roles: Role[] = (entity.roles || []).map(
      (role) => new Role(role.id, role.name, role.description)
    );

    return new User(
      entity.id,
      entity.username,
      entity.email,
      entity.passwordHash,
      entity.firstName,
      entity.lastName,
      entity.isActive,
      entity.isLocked,
      entity.failedLoginAttempts,
      entity.twoFactorEnabled,
      entity.createdAt,
      entity.updatedAt,
      entity.lastLoginAt,
      roles
    );
  }

  /**
   * De Domain → Persistence (TypeORM)
   */
  static toPersistence(user: User): UserEntity {
    const entity = new UserEntity();

    entity.id = user.id;
    entity.username = user.username;
    entity.email = user.email;
    entity.passwordHash = user.passwordHash;
    entity.firstName = user.firstName;
    entity.lastName = user.lastName;
    entity.isActive = user.isActive;
    entity.isLocked = user.isLocked;
    entity.failedLoginAttempts = user.failedLoginAttempts;
    entity.twoFactorEnabled = user.twoFactorEnabled;
    entity.createdAt = user.createdAt;
    entity.updatedAt = user.updatedAt;
    entity.lastLoginAt = user.lastLoginAt;

    entity.roles = (user.roles || []).map((r) => {
      const role = new RoleEntity();
      role.id = r.id;
      role.name = r.name;
      role.description = r.description;
      return role;
    });

    return entity;
  }

  /**
   * De Domain → DTO (lo que devuelves al cliente)
   */
  static toDTO(user: User): UserDTO {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: `${user.firstName} ${user.lastName}`,
      roles: user.roles.map((role) => role.name),
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
    };
  }
}
