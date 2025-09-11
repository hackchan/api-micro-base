// // src/infrastructure/repositories/BaseRepository.ts
// import { IReader, IWriter, IExists } from "@domain/repositories/base";
// import { AppDataSource } from "@config/data-source";
// import { ObjectType, Repository, FindOptionsWhere } from "typeorm";
// import { EntityBase } from "@domain/entities/EntityBase"; // 👈 Nueva interfaz base

// // Interfaz base para todas las entidades
// export interface EntityBase {
//   id: string;
// }

// export abstract class BaseRepository<T extends EntityBase>
//   implements IReader<T>, IWriter<T>, IExists
// {
//   protected repository: Repository<T>;

//   constructor(entity: ObjectType<T>) {
//     this.repository = AppDataSource.getRepository(entity);
//   }

//   async findById(id: string): Promise<T | null> {
//     return this.repository.findOne({
//       where: { id } as FindOptionsWhere<T>, // 👈 Cast necesario
//     });
//   }

//   async findAll(): Promise<T[]> {
//     return this.repository.find();
//   }

//   async create(entity: T): Promise<T> {
//     return this.repository.save(entity);
//   }

//   async update(entity: T): Promise<void> {
//     await this.repository.save(entity);
//   }

//   async delete(id: string): Promise<void> {
//     await this.repository.delete(id);
//   }

//   async exists(criteria: Partial<T>): Promise<boolean> {
//     const count = await this.repository.count({
//       where: criteria as FindOptionsWhere<T>, // 👈 Cast necesario
//     });
//     return count > 0;
//   }
// }
