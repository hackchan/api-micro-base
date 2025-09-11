import { EntityBase } from "./EntityBase";

export class Permission implements EntityBase {
  constructor(
    public readonly id: string,
    public name: string,
    public description?: string,
    public category?: string
  ) {}
}
