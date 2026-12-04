import { clerkClient, ClerkClient } from "@clerk/express";
import {prisma} from "../../config/db.js";

export async function syncUser(clerkId: string){
    const existingUser = await prisma.user.findUnique({
        where:{
            id:clerkId
        }
    });
    if(existingUser){
       return existingUser; 
    }
    
    const clerkUser = await clerkClient.users.getUser(clerkId); 
    const primaryEmail = clerkUser.emailAddresses.find((email)=> email.id === clerkUser.primaryEmailAddressId); 
    if(!primaryEmail||primaryEmail.verification?.status!=="verified"){
        throw new Error("User email is not verified");
    }
    const newUser = await prisma.user.upsert({
        where:{
            clerkId
           
        }, 
        update:{

        }, 
        create:{
             clerkId,
            email: primaryEmail.emailAddress,
            firstName: clerkUser.firstName,
            lastName: clerkUser.lastName
        }

    });
    return newUser; 

}