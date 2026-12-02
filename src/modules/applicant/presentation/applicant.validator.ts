import type { Request, Response, NextFunction } from "express";

export class ApplicantValidator {
    validateCreate(req: Request, res: Response, next: NextFunction): void {
        try {
            const { date_start, status, email } = req.body;

            if (typeof date_start !== "string" || !date_start.trim()) throw new Error("date_start is required and must be a non-empty string");
            if (typeof status !== "string" || !status.trim()) throw new Error("status is required and must be a non-empty string");
            if (typeof email !== "string" || !email.trim()) throw new Error("email is required and must be a non-empty string");

            next();
        } catch (error) {
            res.status(422).json({
                success: false,
                error: error instanceof Error ? error.message : "Invalid request"
            });
        }
    }

    validateUuidParam(req: Request, res: Response, next: NextFunction): void {
        try {
            const uuid = req.params.uuid as string;

            if (!uuid || !uuid.trim()) throw new Error("uuid cannot be empty");

            next();
        } catch (error) {
            res.status(422).json({
                success: false,
                error: error instanceof Error ? error.message : "Invalid request"
            });
        }
    }
}