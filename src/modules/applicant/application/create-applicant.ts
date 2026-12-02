import { AppError } from "../../shared/error/app.error.js";
import type { ApplicantRepository } from "../infraestructure/repository/applicant.repository.interface.js";
import type { ApplicantModel } from "../infraestructure/model/applicant.model.js";
import type { UserRepository } from "../../user/infraestructure/repository/user.repository.interface.js";

type CreateApplicantInput = Omit<ApplicantModel, "uuid" | "user_uuid"> & {
    email: string;
};

export class CreateApplicantUseCase {
    constructor(
        private readonly applicantRepository: ApplicantRepository,
        private readonly userRepository: UserRepository
    ) {}

    async execute(data: CreateApplicantInput): Promise<ApplicantModel> {
        const user = await this.userRepository.findByEmail(data.email);

        if (!user) throw new AppError("User not found", 404);

        const { email, ...rest } = data;

        return this.applicantRepository.create({ ...rest, user_uuid: user.uuid });
    }
}