export interface IReader<T> {
  findById(id: string): Promise<T | null>;
  findAll(): Promise<T[]>;
}
