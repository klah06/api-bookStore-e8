export interface  createUserDTO {
    nome: string;
    email: string;
    password: string;
}

export interface UserData {
    id: string;
    nome: string;
    email: string;
    password: string;
    creatdAt: Date;
}

export interface IUserRepository {
    findByEmail(email: string): Promise<UserData | null>;
    create(data: createUserDTO): Promise<UserData>;
}