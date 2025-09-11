import { IRoleRepository } from "@domain/repositories/roles/IRoleRepository";
import { AppError } from "@errors/AppError";
export class DeleteRoleUseCase {
  constructor(private readonly roleRepository: IRoleRepository) {}
  async execute(id: string): Promise<void> {
    const role = await this.roleRepository.findById(id);
    if (!role) {
      throw new AppError("Rol no encontrado", 404, "ROLE_NOT_FOUND", { id });
    }
    await this.roleRepository.delete(id);
  }
}
