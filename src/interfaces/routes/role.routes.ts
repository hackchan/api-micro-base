import { Router } from "express";
import { RoleController } from "@interfaces/controllers/RoleController";
import { validateSchema } from "@middlewares/ValidateSchema";
import { createRoleSchema } from "@schemas/roles/role.schema";
import { updateRoleSchema } from "@schemas/roles/role.schema";
import { rolIdParamSchema } from "@schemas/roles/role.schema";

const router = Router();
const controller = new RoleController();

// POST /roles
router.post("/", validateSchema(createRoleSchema, "body"), controller.create);
router.get("/", controller.list);
router.patch(
  "/:id",
  validateSchema(rolIdParamSchema, "params"),
  validateSchema(updateRoleSchema, "body"),
  controller.update
);
router.delete(
  "/:id",
  validateSchema(rolIdParamSchema, "params"),
  controller.remove
);
export default router;
