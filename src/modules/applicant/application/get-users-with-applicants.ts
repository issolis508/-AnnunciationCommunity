import type { ApplicantRepository } from "../infraestructure/repository/applicant.repository.interface.js";
import type { UserRepository } from "../../user/infraestructure/repository/user.repository.interface.js";
import type { UserApplicantModel } from "../infraestructure/model/user-applicant.model.js";

export class GetUsersWithApplicantsUseCase {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly applicantRepository: ApplicantRepository
    ) {}

    async execute(): Promise<UserApplicantModel[]> {
        const applicants = await this.applicantRepository.findAll();
        const users = await this.userRepository.findAll();

        const usersByUuid = new Map(users.map(user => [user.uuid, user]));

        return applicants
            .map(applicant => {
                const user = usersByUuid.get(applicant.user_uuid);
                if (!user) return null;

                return {
                    user: {
                        uuid: user.uuid,
                        name: user.name,
                        f_lastname: user.f_lastname,
                        email: user.email
                    },
                    applicant_uuid: applicant.uuid,
                    status: applicant.status
                };
            })
            .filter((entry): entry is UserApplicantModel => entry !== null);
    }
}