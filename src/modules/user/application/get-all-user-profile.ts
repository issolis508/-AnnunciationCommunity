import type { FindAllUserUseCase } from "./find-all-user.js";
import type { ApplicantRepository } from "../../applicant/infraestructure/repository/applicant.repository.interface.js";
import type { UserProfileModel } from "../infraestructure/model/user-profile..model.js";

export class GetAllUserProfilesUseCase {
    constructor(
        private readonly findAllUserUseCase: FindAllUserUseCase,
        private readonly applicantRepository: ApplicantRepository
    ) { }

    async execute(): Promise<UserProfileModel[]> {
        const users = await this.findAllUserUseCase.execute();
        const applicants = await this.applicantRepository.findAll();

        const applicantUserUuids = new Set(
            applicants
                .filter(applicant => applicant.status === "inprogress" || applicant.status === "completed")
                .map(applicant => applicant.user_uuid)
        );

        return users.map(user => ({
            ...user,
            isApplicant: applicantUserUuids.has(user.uuid)
        }));
    }
}