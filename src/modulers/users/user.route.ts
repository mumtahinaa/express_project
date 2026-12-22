import { Router, type Request, type Response } from "express";

import { userController } from "./user.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const route = Router();
route.post("/", userController.createUser);
route.get(
  "/",
  auth(USER_ROLE.admin, USER_ROLE.agent),
  userController.getAllUser,
);
route.get(
  "/:id",
  auth(USER_ROLE.admin, USER_ROLE.agent, USER_ROLE.user),
  userController.getSingleUser,
);
route.put(
  "/:id",
  auth(USER_ROLE.admin, USER_ROLE.user),
  userController.updateSingleUser,
);
route.delete("/:id", userController.deleteUser);

export const userRoute = route;
