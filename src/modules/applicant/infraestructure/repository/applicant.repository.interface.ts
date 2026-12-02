import type { ApplicantModel } from "../model/applicant.model.js";

export interface ApplicantRepository {
    findAll(): Promise<ApplicantModel[]>;
    findByUuid(uuid: string): Promise<ApplicantModel | null>;
    findByUserUuid(userUuid: string): Promise<ApplicantModel[]>;
    create(data: Omit<ApplicantModel, "uuid">): Promise<ApplicantModel>;
}