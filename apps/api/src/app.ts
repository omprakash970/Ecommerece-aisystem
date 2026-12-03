import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { prisma } from "./config/db.js";

import { env } from "./config/env.js";
import { success } from "zod";

const app = express();

// Security headers
app.use(helmet());

// Cross-origin configuration
app.use(
    cors({
        origin: [
            env.FRONTEND_URL,
            env.ADMIN_URL
        ],
        credentials: true
    })
);

// Request body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use(
    morgan(
        env.NODE_ENV === "development"
            ? "dev"
            : "combined"
    )
);

// Root endpoint
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to CommerceAI API",
        version: "1.0.0"
    });
});

// Health check endpoint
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
app.get("/api/v1/ready", async(req, res)=>{
    try{
        await prisma.$queryRaw`SELECT 1`;
        res.status(200).json({
            success: true,
            status: "ready",
            database: "connected ",
        });
    }catch(error){
        console.error("Database connection error:", error);
        res.status(503).json({
            success: false,
            status: "not ready",
            database: "disconnected",
            
        })
    }
})



// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

export default app;