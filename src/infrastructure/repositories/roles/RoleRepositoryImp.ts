import { Role } from "@domain/entities/Role";
import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { AppDataSource } from "@config/data-source";
import { RoleEntity } from "@infrastructure/database/entities/RoleEntity";
import { RoleMapper } from "@infrastructure/mappers/RoleMapper";
import { throws } from "assert";

export class RoleRepositoryImpl implements IRoleRepository {
  private repo = AppDataSource.getRepository(RoleEntity);

  async exists(criteria: Partial<any>): Promise<boolean> {
    const count = await this.repo.count({ where: criteria });
    return count > 0;
  }
  async existsByName(name: string): Promise<boolean> {
    return this.exists({ name });
  }

  async findByName(name: string): Promise<Role | null> {
    const entity = await this.repo.findOne({ where: { name } });
    return entity ? RoleMapper.toDomain(entity) : null;
  }

  findByPermission(permission: string): Promise<Role[]> {
    throw new Error("Method not implemented.");
  }

  async findById(id: string): Promise<Role | null> {
    const entity = await this.repo.findOne({ where: { id } });
    return entity ? RoleMapper.toDomain(entity) : null;
  }

  async findAll(): Promise<Role[]> {
    const entities = await this.repo.find({ relations: ["permissions"] });
    return entities.map(RoleMapper.toDomain);
  }

  addPermission(roleId: string, permissionId: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
  removePermission(roleId: string, permission: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
  async create(role: Role): Promise<Role> {
    const entity = RoleMapper.toPersistence(role);
    const savedEntity = await this.repo.save(entity);
    return RoleMapper.toDomain(savedEntity);
  }

  async update(role: Role): Promise<void> {
    const entity = RoleMapper.toPersistence(role);
    await this.repo.save(entity);
  }
  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
