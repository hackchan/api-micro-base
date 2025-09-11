// src/infrastructure/repositories/PermissionRepositoryImpl.ts
import { Permission } from "@domain/entities/Permissions";
import { IPermissionRepository } from "@domain/repositories/permissions/IPermissionRepository";
import { AppDataSource } from "@config/data-source";
import { PermissionEntity } from "@infrastructure/database/entities/PermissionEntity";
import { PermissionMapper } from "@infrastructure/mappers/PermissionMapper";
import { FindOptionsWhere, In } from "typeorm";

export class PermissionRepositoryImpl implements IPermissionRepository {
  private repo = AppDataSource.getRepository(PermissionEntity);

  async exists(criteria: Partial<PermissionEntity>): Promise<boolean> {
    const count = await this.repo.count({ where: criteria });
    return count > 0;
  }

  async existsByName(name: string): Promise<boolean> {
    const count = await this.repo.count({
      where: { name } as FindOptionsWhere<PermissionEntity>,
    });
    return count > 0;
  }

  async findByName(name: string): Promise<Permission | null> {
    const entity = await this.repo.findOne({
      where: { name } as FindOptionsWhere<PermissionEntity>,
    });
    return entity ? PermissionMapper.toDomain(entity) : null;
  }

  async findByCategory(category: string): Promise<Permission[]> {
    const entities = await this.repo.find({
      where: { category } as FindOptionsWhere<PermissionEntity>,
    });
    return entities.map(PermissionMapper.toDomain);
  }

  async findById(id: string): Promise<Permission | null> {
    const entity = await this.repo.findOne({
      where: { id } as FindOptionsWhere<PermissionEntity>,
    });
    return entity ? PermissionMapper.toDomain(entity) : null;
  }

  async findAll(): Promise<Permission[]> {
    const entities = await this.repo.find();
    return entities.map(PermissionMapper.toDomain);
  }

  async create(permission: Permission): Promise<Permission> {
    const entity = PermissionMapper.toPersistence(permission);
    const savedEntity = await this.repo.save(entity);
    return PermissionMapper.toDomain(savedEntity);
  }

  async update(permission: Permission): Promise<void> {
    const entity = PermissionMapper.toPersistence(permission);
    await this.repo.save(entity);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
