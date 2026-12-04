import type {
    Request,
    Response,
    NextFunction
} from "express";
import { getAuth } from "@clerk/express";
import { syncUser } from "../modules/auth/auth.service";

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
    try {
        const auth = getAuth(req);
        if (!auth.userId) {
            res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
            return;
        }
        const user = await syncUser(auth.userId);
        req.currentUser = user;
        next();

    } catch (error) {
        console.error("Authentication error:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}