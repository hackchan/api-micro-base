export interface IWriter<T> {
  create(entity: T): Promise<T>;
  update(entity: T): Promise<void>;
  delete(id: string): Promise<void>;
}
