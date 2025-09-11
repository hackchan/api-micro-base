import { CreateRoleDTO, RoleDTO } from "@domain/dtos/RoleDTOs";
import { Role } from "@domain/entities/Role";
import { Permission } from "@domain/entities/Permissions";
import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { AppError } from "@errors/AppError";
import { throws } from "assert";

export class CreateRoleUseCase {
  constructor(private roleRepository: IRoleRepository) {}

  async execute(request: CreateRoleDTO): Promise<RoleDTO> {
    const exist = await this.roleRepository.findByName(request.name);
    if (exist) {
      throw new AppError("Role already exists", 400, "ROLE_ALREADY_EXISTS");
    }

    const role = new Role(
      crypto.randomUUID(), // 👈 genera ID único
      request.name,
      request.description,
      []
    );

    const created = await this.roleRepository.create(role);

    return {
      id: created.id,
      name: created.name,
      description: created.description,
      permissions: created.permissions,
    };
  }
}
