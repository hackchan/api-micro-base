import { IUserRepository } from "@domain/repositories/users/IUserRepository";
import { UserDTO } from "@domain/dtos/UserDTOs";
import { AppError } from "@errors/AppError";

export class GetUserByIdUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(id: string): Promise<UserDTO> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError("Usuario no encontrado", 404, "USER_NOT_FOUND", {
        id,
      });
    }
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: `${user.firstName} ${user.lastName}`,
      roles: user.roles?.map((r) => r.name),
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
    };
  }
}
