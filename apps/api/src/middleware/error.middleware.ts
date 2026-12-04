import type {
    Request,
    Response,
    NextFunction
} from "express";

import {
    Prisma
} from "../generated/prisma/client.js";

export function errorHandler(
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (res.headersSent) {
        next(error);
        return;
    }

    if (
        error instanceof
        Prisma.PrismaClientKnownRequestError
    ) {
        if (error.code === "P2002") {
            res.status(409).json({
                success: false,
                message: "A unique value already exists"
            });

            return;
        }

        if (error.code === "P2025") {
            res.status(404).json({
                success: false,
                message: "Record not found"
            });

            return;
        }
    }

    if (
        error instanceof SyntaxError &&
        "status" in error &&
        error.status === 400
    ) {
        res.status(400).json({
            success: false,
            message: "Invalid JSON request"
        });

        return;
    }

    console.error(
        "Unhandled API error:",
        error instanceof Error ? error.name : "UnknownError"
    );

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
}