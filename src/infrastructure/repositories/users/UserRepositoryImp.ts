import { User } from "@domain/entities/User";
import { IUserRepository } from "@domain/repositories/users/IUserRepository";
import { AppDataSource } from "@config/data-source";
import { UserEntity } from "@infrastructure/database/entities/UserEntity";
import { UserMapper } from "@infrastructure/mappers/UserMapper";

export class UserRepositoryImpl implements IUserRepository {
  private repo = AppDataSource.getRepository(UserEntity);

  async exists(criteria: Partial<User>): Promise<boolean> {
    const count = await this.repo.count({ where: criteria });
    return count > 0;
  }
  async existsByEmail(email: string): Promise<boolean> {
    return this.exists({ email });
  }

  async existsByUsername(username: string): Promise<boolean> {
    return this.exists({ username });
  }

  // async existsByEmail(email: string): Promise<boolean> {
  //   const count = await this.repo.count({ where: { email } });
  //   return count > 0;
  // }

  // async existsByUsername(username: string): Promise<boolean> {
  //   const count = await this.repo.count({ where: { username } });
  //   return count > 0;
  // }

  async findById(id: string): Promise<User | null> {
    const userEntity = await this.repo.findOne({
      where: { id },
      relations: ["roles"],
    });
    console.log("userEntity:", userEntity);
    return userEntity ? UserMapper.toDomain(userEntity) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const userEntity = await this.repo.findOne({
      where: { email },
    });
    return userEntity ? UserMapper.toDomain(userEntity) : null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const userEntity = await this.repo.findOne({
      where: { username },
    });
    return userEntity ? UserMapper.toDomain(userEntity) : null;
  }

  async findAll(): Promise<User[]> {
    const userEntities = await this.repo.find({ relations: ["roles"] });
    return userEntities.map(UserMapper.toDomain);
  }

  async create(user: User): Promise<User> {
    const entity = UserMapper.toPersistence(user);
    const savedEntity = await this.repo.save(entity);
    return UserMapper.toDomain(savedEntity);
  }

  async update(user: User): Promise<void> {
    const entity = UserMapper.toPersistence(user);
    await this.repo.save(entity);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
