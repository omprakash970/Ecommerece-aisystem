import type { Request, Response } from "express";
import {prisma} from "../../config/db.js"; 

export async function getCurrentUser(req:Request, res:Response){
    const user = await prisma.user.findUnique({
        where:{
            id:req.currentUser!.id
        }, 
        include:{
            memberships:{
                include:{
                    business:true
                }
            }
        }
    });
    res.status(200).json({
        success: true,
        data:user
    });
}