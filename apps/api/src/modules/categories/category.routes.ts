import { Router } from "express";

import {
    requireAuth
} from "../../middleware/auth.middleware.js";

import {
    requireTenant
} from "../../middleware/tenant.middleware.js";

import {
    requireRole
} from "../../middleware/role.middleware.js";

import * as controller from "./category.controller.js";

const router = Router({
    mergeParams: true
});

router.use(requireAuth);
router.use(requireTenant);

router.get("/", controller.listCategories);

router.get(
    "/:categoryId",
    controller.getCategory
);

router.post(
    "/",
    requireRole("OWNER", "ADMIN"),
    controller.createCategory
);

router.patch(
    "/:categoryId",
    requireRole("OWNER", "ADMIN"),
    controller.updateCategory
);

router.delete(
    "/:categoryId",
    requireRole("OWNER", "ADMIN"),
    controller.deleteCategory
);

export default router;