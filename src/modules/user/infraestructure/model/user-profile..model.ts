import type { UserModel } from "./user.model.js";

export interface UserProfileModel extends UserModel {
    isApplicant: boolean;
}