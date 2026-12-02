import type { Request, Response, NextFunction } from "express";
import { AppError } from "../../shared/error/app.error.js";
import type { AuthenticatedRequest } from "../../shared/middlewares/auth.middleware.js";
import { FindAllApplicantUseCase } from "../application/find-all-applicant.js";
import { FindApplicantByUuidUseCase } from "../application/find-applicant-by-uuid.js";
import { FindApplicantByUserUuidUseCase } from "../application/find-applicant-by-user-uuid.js";
import { CreateApplicantUseCase } from "../application/create-applicant.js";
import { GetUsersWithApplicantsUseCase } from "../application/get-users-with-applicants.js";

export class ApplicantController {
    constructor(
        private readonly findAllApplicantUseCase: FindAllApplicantUseCase,
        private readonly findApplicantByUuidUseCase: FindApplicantByUuidUseCase,
        private readonly findApplicantByUserUuidUseCase: FindApplicantByUserUuidUseCase,
        private readonly createApplicantUseCase: CreateApplicantUseCase,
        private readonly getUsersWithApplicantsUseCase: GetUsersWithApplicantsUseCase
    ) {}

    async findAll(_req: Request, res: Response, _next: NextFunction): Promise<void> {
        try {
            const applicants = await this.findAllApplicantUseCase.execute();
            res.status(200).json({ success: true, data: applicants });
        } catch (error) {
            this.handleError(error, res);
        }
    }

    async findByUuid(req: Request, res: Response, _next: NextFunction): Promise<void> {
        try {
            const { uuid } = req.params as { uuid: string };
            const applicant = await this.findApplicantByUuidUseCase.execute(uuid);

            if (!applicant) throw new AppError("Applicant not found", 404);

            res.status(200).json({ success: true, data: applicant });
        } catch (error) {
            this.handleError(error, res);
        }
    }

    async findMe(req: AuthenticatedRequest, res: Response, _next: NextFunction): Promise<void> {
        try {
            if (!req.user) throw new AppError("Unauthorized", 401);

            const applicants = await this.findApplicantByUserUuidUseCase.execute(req.user.uuid);
            res.status(200).json({ success: true, data: applicants });
        } catch (error) {
            this.handleError(error, res);
        }
    }

    async findUsersWithApplicants(_req: Request, res: Response, _next: NextFunction): Promise<void> {
        try {
            const usersWithApplicants = await this.getUsersWithApplicantsUseCase.execute();
            res.status(200).json({ success: true, data: usersWithApplicants });
        } catch (error) {
            this.handleError(error, res);
        }
    }

    async create(req: Request, res: Response, _next: NextFunction): Promise<void> {
        try {
            const applicant = await this.createApplicantUseCase.execute(req.body);
            res.status(201).json({ success: true, data: applicant });
        } catch (error) {
            this.handleError(error, res);
        }
    }

    private handleError(error: unknown, res: Response): void {
        if (error instanceof AppError) {
            res.status(error.status).json({ success: false, error: error.message });
        } else if (error instanceof Error) {
            res.status(500).json({ success: false, error: error.message });
        } else {
            res.status(500).json({ success: false, error: "Unexpected error" });
        }
    }
}