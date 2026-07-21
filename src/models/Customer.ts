export interface Customer {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    createdDate: Date;
    modifiedDate?: Date;
    isActive: boolean;
}