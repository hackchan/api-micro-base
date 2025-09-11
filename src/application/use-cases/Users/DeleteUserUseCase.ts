import { IUserRepository } from "@domain/repositories/users/IUserRepository";
import { AppError } from "@errors/AppError";

export class DeleteUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError("Usuario no encontrado", 404, "USER_NOT_FOUND", {
        id,
      });
    }
    await this.userRepository.delete(id);
  }
}
