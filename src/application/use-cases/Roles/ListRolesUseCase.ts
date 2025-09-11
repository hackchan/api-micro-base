import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { RoleDTO } from "@domain/dtos/RoleDTOs";
export class ListRolesUseCase {
  constructor(private readonly roleRepository: IRoleRepository) {}

  async execute(): Promise<RoleDTO[]> {
    const roles = await this.roleRepository.findAll();
    console.log(roles);
    return roles;
    // return roles.map((r) => ({
    //   id: r.id,
    //   name: r.name,
    //   description: r.description,
    //   permissions: r.permissions,
    // }));
  }
}
