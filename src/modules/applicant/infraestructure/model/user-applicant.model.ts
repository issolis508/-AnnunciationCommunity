export interface UserApplicantModel {
    user: {
        uuid: string;
        name: string;
        f_lastname: string;
        email: string | null;
    };
    applicant_uuid: string;
    status: string;
}