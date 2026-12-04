import type { Request, Response } from "express";

import {
    createBusinessSchema
} from "./business.schema.js";

import * as businessService from "./business.service.js";

export async function registerBusiness(
    req: Request,
    res: Response
) {
    const result = createBusinessSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json({
            success: false,
            message: "Invalid business data",
            errors: result.error.issues
        });

        return;
    }

    const business = await businessService.createBusiness(
        req.currentUser!.id,
        result.data
    );

    res.status(201).json({
        success: true,
        message: "Business created successfully",
        data: business
    });
}

export async function listBusinesses(
    req: Request,
    res: Response
) {
    const businesses =
        await businessService.getUserBusinesses(
            req.currentUser!.id
        );

    res.status(200).json({
        success: true,
        data: businesses
    });
}

export async function getBusiness(
    req: Request,
    res: Response
) {
    const business =
        await businessService.getBusinessById(
            req.tenant!.businessId
        );

    res.status(200).json({
        success: true,
        data: business
    });
}