import { Router } from "express";
import { UserController } from "@interfaces/controllers/UserController";
import { validateSchema } from "@middlewares/ValidateSchema";
import {
  createUserSchema,
  updateUserSchema,
  userIdParamSchema,
  addRolesSchema,
} from "@schemas/users/user.schema";

const router = Router();
const controller = new UserController();

router.post("/", validateSchema(createUserSchema, "body"), controller.create);
router.get("/", controller.list);
router.get(
  "/:id",
  validateSchema(userIdParamSchema, "params"),
  controller.getById
);
router.patch(
  "/:id",
  validateSchema(userIdParamSchema, "params"),
  validateSchema(updateUserSchema, "body"),
  controller.update
);
router.delete(
  "/:id",
  validateSchema(userIdParamSchema, "params"),
  controller.remove
);

router.post(
  "/:id/roles",
  validateSchema(userIdParamSchema, "params"),
  validateSchema(addRolesSchema, "body"),
  controller.addRoles
);

router.delete(
  "/:id/roles",
  validateSchema(userIdParamSchema, "params"),
  validateSchema(addRolesSchema, "body"),
  controller.removeRoles
);

export default router;
