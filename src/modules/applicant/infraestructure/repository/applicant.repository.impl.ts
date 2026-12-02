import { Pool } from "pg";
import pool from "../../../shared/config/db.js";
import { AppError } from "../../../shared/error/app.error.js";
import type { ApplicantModel } from "../model/applicant.model.js";
import type { ApplicantRepository } from "./applicant.repository.interface.js";

export class ApplicantRepositoryImpl implements ApplicantRepository {
    constructor(
        private readonly db: Pool = pool
    ) {}

    async findAll(): Promise<ApplicantModel[]> {
        try {
            const result = await this.db.query<ApplicantModel>(
                `SELECT uuid, date_start, date_end, status, user_uuid FROM applicant_data`
            );

            return result.rows;
        } catch (error) {
            throw new AppError(`Failed to fetch applicants: ${error instanceof Error ? error.message : error}`, 500);
        }
    }

    async findByUuid(uuid: string): Promise<ApplicantModel | null> {
        try {
            const result = await this.db.query<ApplicantModel>(
                `SELECT uuid, date_start, date_end, status, user_uuid FROM applicant_data WHERE uuid = $1`,
                [uuid]
            );

            return result.rows[0] ?? null;
        } catch (error) {
            throw new AppError(`Failed to fetch applicant: ${error instanceof Error ? error.message : error}`, 500);
        }
    }

    async findByUserUuid(userUuid: string): Promise<ApplicantModel[]> {
        try {
            const result = await this.db.query<ApplicantModel>(
                `SELECT uuid, date_start, date_end, status, user_uuid FROM applicant_data WHERE user_uuid = $1`,
                [userUuid]
            );

            return result.rows;
        } catch (error) {
            throw new AppError(`Failed to fetch applicants for user: ${error instanceof Error ? error.message : error}`, 500);
        }
    }

    async create(data: Omit<ApplicantModel, "uuid">): Promise<ApplicantModel> {
        try {
            const result = await this.db.query<ApplicantModel>(
                `INSERT INTO applicant_data (date_start, date_end, status, user_uuid)
                 VALUES ($1, $2, $3, $4)
                 RETURNING uuid, date_start, date_end, status, user_uuid`,
                [data.date_start, data.date_end, data.status, data.user_uuid]
            );

            return result.rows[0]!;
        } catch (error) {
            throw new AppError(`Failed to create applicant: ${error instanceof Error ? error.message : error}`, 500);
        }
    }
}