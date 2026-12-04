import type{
    User, 
    BusinessRole
} from '../generated/prisma/client.js'; 
declare global{
    namespace Express {
        interface Request{
            currentUser?: User; 
            tenant?:{
                businessId: string;
                role: BusinessRole;
            }
        }
    }
}
export{}