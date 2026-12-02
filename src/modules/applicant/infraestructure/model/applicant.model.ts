export interface ApplicantModel {
    uuid: string;
    date_start: string;
    date_end: string | null;
    status: string;
    user_uuid: string;
}