import { IUserRepository } from "@domain/repositories/users/IUserRepository";
import { UserDTO } from "@domain/dtos/UserDTOs";

export class ListUsersUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(): Promise<UserDTO[]> {
    const users = await this.userRepository.findAll();
    console.log("Users fetched:", users);
    return users.map((u) => ({
      id: u.id,
      username: u.username,
      email: u.email,
      fullName: `${u.firstName} ${u.lastName}`,
      roles: u.roles.map((r) => r.name),
      isActive: u.isActive,
      lastLoginAt: u.lastLoginAt,
    }));
  }
}
