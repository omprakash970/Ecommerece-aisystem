import type {
    Request,
    Response,
    NextFunction
} from "express";

import type {
    BusinessRole
} from "../generated/prisma/client.js";

export function requireRole(
    ...allowedRoles: BusinessRole[]
) {
    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        if (
            !req.tenant ||
            !allowedRoles.includes(req.tenant.role)
        ) {
            res.status(403).json({
                success: false,
                message: "Insufficient permissions"
            });

            return;
        }

        next();
    };
}