import type { ApplicantRepository } from "../infraestructure/repository/applicant.repository.interface.js";
import type { ApplicantModel } from "../infraestructure/model/applicant.model.js";

export class FindAllApplicantUseCase {
    constructor(
        private readonly applicantRepository: ApplicantRepository
    ) {}

    async execute(): Promise<ApplicantModel[]> {
        return this.applicantRepository.findAll();
    }
}