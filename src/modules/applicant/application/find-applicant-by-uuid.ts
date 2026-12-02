import type { ApplicantRepository } from "../infraestructure/repository/applicant.repository.interface.js";
import type { ApplicantModel } from "../infraestructure/model/applicant.model.js";

export class FindApplicantByUuidUseCase {
    constructor(
        private readonly applicantRepository: ApplicantRepository
    ) {}

    async execute(uuid: string): Promise<ApplicantModel | null> {
        return this.applicantRepository.findByUuid(uuid);
    }
}