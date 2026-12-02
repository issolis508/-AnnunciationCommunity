import type { ApplicantRepository } from "../infraestructure/repository/applicant.repository.interface.js";
import type { ApplicantModel } from "../infraestructure/model/applicant.model.js";

export class FindApplicantByUserUuidUseCase {
    constructor(
        private readonly applicantRepository: ApplicantRepository
    ) {}

    async execute(userUuid: string): Promise<ApplicantModel[]> {
        return this.applicantRepository.findByUserUuid(userUuid);
    }
}