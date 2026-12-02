import { Router } from "express";
import { ApplicantController } from "./applicant.controller.js";
import { ApplicantValidator } from "./applicant.validator.js";
import { ApplicantRepositoryImpl } from "../infraestructure/repository/applicant.repository.impl.js";
import { UserRepositoryImpl } from "../../user/infraestructure/repository/user.repository.impl.js";
import { FindAllApplicantUseCase } from "../application/find-all-applicant.js";
import { FindApplicantByUuidUseCase } from "../application/find-applicant-by-uuid.js";
import { FindApplicantByUserUuidUseCase } from "../application/find-applicant-by-user-uuid.js";
import { CreateApplicantUseCase } from "../application/create-applicant.js";
import { GetUsersWithApplicantsUseCase } from "../application/get-users-with-applicants.js";
import { authMiddleware } from "../../shared/middlewares/auth.middleware.js";

const applicantRepository = new ApplicantRepositoryImpl();
const userRepository = new UserRepositoryImpl();

const controller = new ApplicantController(
    new FindAllApplicantUseCase(applicantRepository),
    new FindApplicantByUuidUseCase(applicantRepository),
    new FindApplicantByUserUuidUseCase(applicantRepository),
    new CreateApplicantUseCase(applicantRepository, userRepository),
    new GetUsersWithApplicantsUseCase(userRepository, applicantRepository)
);

const validator = new ApplicantValidator();

export const applicantRouter = Router();

applicantRouter.use(authMiddleware);

applicantRouter.get("/", controller.findAll.bind(controller));
applicantRouter.get("/me", controller.findMe.bind(controller));
applicantRouter.get("/with-users", controller.findUsersWithApplicants.bind(controller));
applicantRouter.get("/:uuid", validator.validateUuidParam.bind(validator), controller.findByUuid.bind(controller));
applicantRouter.post("/", validator.validateCreate.bind(validator), controller.create.bind(controller));