import { prisma } from "../../config/db.js";

import type {
    CreateBusinessInput
} from "./business.schema.js";

export async function createBusiness(
    userId: string,
    data: CreateBusinessInput
) {
    return prisma.business.create({
        data: {
            ...data,

            members: {
                create: {
                    userId,
                    role: "OWNER"
                }
            }
        },

        include: {
            members: true
        }
    });
}

export async function getUserBusinesses(userId: string) {
    return prisma.businessMember.findMany({
        where: {
            userId
        },

        include: {
            business: true
        },

        orderBy: {
            createdAt: "desc"
        }
    });
}

export async function getBusinessById(businessId: string) {
    return prisma.business.findUniqueOrThrow({
        where: {
            id: businessId
        }
    });
}