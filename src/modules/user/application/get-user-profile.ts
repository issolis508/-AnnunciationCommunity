import type { FindUserByUuidUseCase } from "./find-user-by-uuid.js";
import type { ApplicantRepository } from "../../applicant/infraestructure/repository/applicant.repository.interface.js";
import type { UserProfileModel } from "../infraestructure/model/user-profile..model.js";

export class GetUserProfileUseCase {
    constructor(
        private readonly findUserByUuidUseCase: FindUserByUuidUseCase,
        private readonly applicantRepository: ApplicantRepository
    ) {}

    async execute(uuid: string): Promise<UserProfileModel | null> {
        const user = await this.findUserByUuidUseCase.execute(uuid);

        if (!user) return null;

        const applicants = await this.applicantRepository.findByUserUuid(uuid);
        const isApplicant = applicants.some(applicant => applicant.status === "inprogress" || applicant.status === "completed");

        return { ...user, isApplicant };
    }
}