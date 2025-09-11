import { Request, Response, NextFunction } from "express";
import { UserRepositoryImpl } from "@infrastructure/repositories/users/UserRepositoryImp";
import { CreateUserUseCase } from "@application/use-cases/Users/CreateUserUseCase";
import { ListUsersUseCase } from "@application/use-cases/Users/ListUserUseCase";
import { GetUserByIdUseCase } from "@application/use-cases/Users/GetUserByIdUseCase";
import { UpdateUserUseCase } from "@application/use-cases/Users/UpdateUserUseCase ";
import { DeleteUserUseCase } from "@application/use-cases/Users/DeleteUserUseCase";
import { asyncHandler } from "@middlewares/AsyncHandler";
import { successResponse } from "@utils/response";
const repo = new UserRepositoryImpl();

export class UserController {
  create = asyncHandler(async (req: Request, res: Response) => {
    const uc = new CreateUserUseCase(repo);
    const result = await uc.execute(req.body);
    return successResponse(res, result, "Usuario creado exitosamente", 201);
  });

  list = asyncHandler(async (_req: Request, res: Response) => {
    const uc = new ListUsersUseCase(repo);
    const result = await uc.execute();
    return successResponse(res, result, "Usuarios listados correctamente");
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const uc = new GetUserByIdUseCase(repo);
    const result = await uc.execute(req.params.id);
    console.log("User fetched by ID:", result);
    return successResponse(res, result, "Usuario obtenido correctamente");
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const uc = new UpdateUserUseCase(repo);
    const result = await uc.execute(req.params.id, req.body);
    return successResponse(res, result, "Usuario actualizado correctamente");
  });

  remove = asyncHandler(async (req: Request, res: Response) => {
    const uc = new DeleteUserUseCase(repo);
    await uc.execute(req.params.id);
    return successResponse(res, null, "Usuario eliminado correctamente");
  });
}
