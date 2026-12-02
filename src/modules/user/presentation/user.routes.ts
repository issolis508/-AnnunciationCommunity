import { Router } from "express";
import { UserController } from "./user.controller.js";
import { UserValidator } from "./user.validator.js";
import { UserRepositoryImpl } from "../infraestructure/repository/user.repository.impl.js";
import { ApplicantRepositoryImpl } from "../../applicant/infraestructure/repository/applicant.repository.impl.js";
import { FindAllUserUseCase } from "../application/find-all-user.js";
import { FindUserByUuidUseCase } from "../application/find-user-by-uuid.js";
import { CreateUserUseCase } from "../application/create-user.js";
import { GetAllUserProfilesUseCase } from "../application/get-all-user-profile.js";
import { GetUserProfileUseCase } from "../application/get-user-profile.js";
import { authMiddleware } from "../../shared/middlewares/auth.middleware.js";

const userRepository = new UserRepositoryImpl();
const applicantRepository = new ApplicantRepositoryImpl();
const findUserByUuidUseCase = new FindUserByUuidUseCase(userRepository);

const controller = new UserController(
    new GetAllUserProfilesUseCase(new FindAllUserUseCase(userRepository), applicantRepository),
    new GetUserProfileUseCase(findUserByUuidUseCase, applicantRepository),
    new CreateUserUseCase(userRepository)
);

const validator = new UserValidator();

export const userRouter = Router();

userRouter.use(authMiddleware);

userRouter.get("/", controller.findAll.bind(controller));
userRouter.get("/me", controller.findMe.bind(controller));
userRouter.get("/:uuid", validator.validateUuidParam.bind(validator), controller.findByUuid.bind(controller));
userRouter.post("/", validator.validateCreate.bind(validator), controller.create.bind(controller));