import { prisma } from "../../config/db.js";

import type {
    CreateCategoryInput,
    UpdateCategoryInput
} from "./category.schema.js";

export async function createCategory(
    businessId: string,
    data: CreateCategoryInput
) {
    return prisma.category.create({
        data: {
            ...data,
            businessId
        }
    });
}

export async function listCategories(
    businessId: string
) {
    return prisma.category.findMany({
        where: {
            businessId
        },

        orderBy: [
            { sortOrder: "asc" },
            { name: "asc" }
        ]
    });
}

export async function getCategory(
    businessId: string,
    categoryId: string
) {
    return prisma.category.findUniqueOrThrow({
        where: {
            id: categoryId,
            businessId
        }
    });
}

export async function updateCategory(
    businessId: string,
    categoryId: string,
    data: UpdateCategoryInput
) {
    return prisma.category.update({
        where: {
            id: categoryId,
            businessId
        },

        data
    });
}

export async function deleteCategory(
    businessId: string,
    categoryId: string
) {
    return prisma.category.update({
        where: {
            id: categoryId,
            businessId
        },

        data: {
            isActive: false
        }
    });
}