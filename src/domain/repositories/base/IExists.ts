export interface IExists {
  exists(criteria: Partial<any>): Promise<boolean>;
}
