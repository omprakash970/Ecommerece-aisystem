import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import categoryRoutes from
    "./modules/categories/category.routes.js";

import { clerkMiddleware } from "@clerk/express";

import { env } from "./config/env.js";
import { prisma } from "./config/db.js";

import authRoutes from "./modules/auth/auth.routes.js";

import businessRoutes from
    "./modules/businesses/business.routes.js";

import {
    errorHandler
} from "./middleware/error.middleware.js";

const app = express();

// Security
app.use(helmet());

// CORS
app.use(cors({
    origin: [
        env.FRONTEND_URL,
        env.ADMIN_URL
    ],
    credentials: true
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging
app.use(
    morgan(
        env.NODE_ENV === "development"
            ? "dev"
            : "combined"
    )
);

// Clerk authentication
app.use(clerkMiddleware({
    authorizedParties: [
        env.FRONTEND_URL,
        env.ADMIN_URL
    ]
}));

// Root
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to CommerceAI API",
        version: "1.0.0"
    });
});

// Health
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "healthy",
        service: "commerce-ai-api",
        environment: env.NODE_ENV,
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Readiness
app.get("/api/v1/ready", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.status(200).json({
            success: true,
            status: "ready",
            database: "connected"
        });

    } catch {
        res.status(503).json({
            success: false,
            status: "not ready",
            database: "unavailable"
        });
    }
});

// Application routes
app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/businesses", businessRoutes);


    app.use(
        "/api/v1/businesses/:businessId/categories",
        categoryRoutes
    );


// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Global error handler
app.use(errorHandler);

export default app; 