import type { Request, Response } from "express";

import {
    createCategorySchema,
    updateCategorySchema
} from "./category.schema.js";

import * as categoryService from "./category.service.js";

export async function createCategory(
    req: Request,
    res: Response
) {
    const result = createCategorySchema.safeParse(
        req.body
    );

    if (!result.success) {
        res.status(400).json({
            success: false,
            message: "Invalid category data",
            errors: result.error.issues
        });

        return;
    }

    const category =
        await categoryService.createCategory(
            req.tenant!.businessId,
            result.data
        );

    res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: category
    });
}

export async function listCategories(
    req: Request,
    res: Response
) {
    const categories =
        await categoryService.listCategories(
            req.tenant!.businessId
        );

    res.status(200).json({
        success: true,
        count: categories.length,
        data: categories
    });
}

export async function getCategory(
    req: Request<{ categoryId: string }>,
    res: Response
) {
    const category =
        await categoryService.getCategory(
            req.tenant!.businessId,
            req.params.categoryId
        );

    res.status(200).json({
        success: true,
        data: category
    });
}

export async function updateCategory(
    req: Request<{ categoryId: string }>,
    res: Response
) {
    const result = updateCategorySchema.safeParse(
        req.body
    );

    if (!result.success) {
        res.status(400).json({
            success: false,
            message: "Invalid category data",
            errors: result.error.issues
        });

        return;
    }

    const category =
        await categoryService.updateCategory(
            req.tenant!.businessId,
            req.params.categoryId,
            result.data
        );

    res.status(200).json({
        success: true,
        message: "Category updated successfully",
        data: category
    });
}

export async function deleteCategory(
    req: Request<{ categoryId: string }>,
    res: Response
) {
    await categoryService.deleteCategory(
        req.tenant!.businessId,
        req.params.categoryId
    );

    res.status(200).json({
        success: true,
        message: "Category deactivated successfully"
    });
}