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

import {
    registerBusiness,
    listBusinesses,
    getBusiness
} from "./business.controller.js";

const router = Router();

router.use(requireAuth);

router.post("/", registerBusiness);

router.get("/", listBusinesses);

router.get(
    "/:businessId",
    requireTenant,
    getBusiness
);

router.get(
    "/:businessId/owner-check",
    requireTenant,
    requireRole("OWNER"),
    (req, res) => {
        res.json({
            success: true,
            message: "Owner access granted"
        });
    }
);

export default router;