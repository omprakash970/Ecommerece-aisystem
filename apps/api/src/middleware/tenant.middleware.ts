import type {
    Request,
    Response,
    NextFunction
} from "express";

import { prisma } from "../config/db.js";

export async function requireTenant(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const businessId = req.params.businessId;

        if (
            typeof businessId !== "string" ||
            !businessId
        ) {
            res.status(400).json({
                success: false,
                message: "Business ID is required"
            });

            return;
        }

        if (!req.currentUser) {
            res.status(401).json({
                success: false,
                message: "Authentication required"
            });

            return;
        }

        const membership =
            await prisma.businessMember.findUnique({
                where: {
                    businessId_userId: {
                        businessId,
                        userId: req.currentUser.id
                    }
                },

                include: {
                    business: true
                }
            });

        if (
            !membership ||
            membership.business.status !== "ACTIVE"
        ) {
            res.status(403).json({
                success: false,
                message: "Business access denied"
            });

            return;
        }

        req.tenant = {
            businessId: membership.businessId,
            role: membership.role
        };

        next();

    } catch (error) {
        next(error);
    }
}