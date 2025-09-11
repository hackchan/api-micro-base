import { Request, Response } from "express";
import { RoleRepositoryImpl } from "@infrastructure/repositories/roles/RoleRepositoryImp";
import { CreateRoleUseCase } from "@application/use-cases/Roles/CreateRoleUseCase";
import { ListRolesUseCase } from "@application/use-cases/Roles/ListRolesUseCase";
import { DeleteRoleUseCase } from "@application/use-cases/Roles/DeleteRoleUseCase";
import { UpdateRoleCase } from "@application/use-cases/Roles/UpdateRoleCase";
import { asyncHandler } from "@middlewares/AsyncHandler";
import { successResponse } from "@utils/response";

const repo = new RoleRepositoryImpl();
export class RoleController {
  create = asyncHandler(async (req: Request, res: Response) => {
    const uc = new CreateRoleUseCase(repo);
    const result = await uc.execute(req.body);
    return successResponse(res, result, "Rol creado exitosamente", 201);
  });

  list = asyncHandler(async (_req: Request, res: Response) => {
    // Implementar lógica para listar roles si es necesario
    const uc = new ListRolesUseCase(repo);
    const result = await uc.execute();
    return successResponse(res, result, "Roles listados correctamente");
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const uc = new UpdateRoleCase(repo);
    const result = await uc.execute(req.params.id, req.body);
    return successResponse(res, result, "Rol actualizado correctamente");
  });

  remove = asyncHandler(async (req: Request, res: Response) => {
    const uc = new DeleteRoleUseCase(repo);
    await uc.execute(req.params.id);
    return successResponse(res, null, "Usuario eliminado correctamente");
  });
}
