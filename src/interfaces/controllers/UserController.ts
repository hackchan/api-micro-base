import { Request, Response, NextFunction } from "express";
import { UserRepositoryImpl } from "@infrastructure/repositories/users/UserRepositoryImp";
import { RoleRepositoryImpl } from "@infrastructure/repositories/roles/RoleRepositoryImp";
import { CreateUserUseCase } from "@application/use-cases/Users/CreateUserUseCase";
import { ListUsersUseCase } from "@application/use-cases/Users/ListUserUseCase";
import { GetUserByIdUseCase } from "@application/use-cases/Users/GetUserByIdUseCase";
import { UpdateUserUseCase } from "@application/use-cases/Users/UpdateUserUseCase ";
import { DeleteUserUseCase } from "@application/use-cases/Users/DeleteUserUseCase";
import { AddRolesToUserUseCase } from "@application/use-cases/Users/AddRolesToUserUseCase";
import { RemoveRolesFromUserUseCase } from "@application/use-cases/Users/RemoveRolesFromUserUseCase";
import { asyncHandler } from "@middlewares/AsyncHandler";
import { successResponse } from "@utils/response";
const userRepo = new UserRepositoryImpl();
const roleRepo = new RoleRepositoryImpl();
export class UserController {
  create = asyncHandler(async (req: Request, res: Response) => {
    const uc = new CreateUserUseCase(userRepo);
    const result = await uc.execute(req.body);
    return successResponse(res, result, "Usuario creado exitosamente", 201);
  });

  list = asyncHandler(async (_req: Request, res: Response) => {
    const uc = new ListUsersUseCase(userRepo);
    const result = await uc.execute();
    return successResponse(res, result, "Usuarios listados correctamente");
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const uc = new GetUserByIdUseCase(userRepo);
    const result = await uc.execute(req.params.id);
    console.log("User fetched by ID:", result);
    return successResponse(res, result, "Usuario obtenido correctamente");
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const uc = new UpdateUserUseCase(userRepo);
    const result = await uc.execute(req.params.id, req.body);
    return successResponse(res, result, "Usuario actualizado correctamente");
  });

  remove = asyncHandler(async (req: Request, res: Response) => {
    const uc = new DeleteUserUseCase(userRepo);
    await uc.execute(req.params.id);
    return successResponse(res, null, "Usuario eliminado correctamente");
  });

  addRoles = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { roleIds } = req.body;

    const uc = new AddRolesToUserUseCase(userRepo, roleRepo);
    const result = await uc.execute(id, roleIds);

    return successResponse(
      res,
      result,
      "Roles asignados al usuario correctamente"
    );
  });

  removeRoles = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { roleIds } = req.body;

    const uc = new RemoveRolesFromUserUseCase(userRepo, roleRepo);
    const result = await uc.execute(id, roleIds);

    return successResponse(
      res,
      result,
      "Roles removidos del usuario correctamente"
    );
  });
}
