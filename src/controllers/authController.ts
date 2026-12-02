    //IMPORTAÇÕES
    import type { Request, Response } from "express";
    import bcrypt from "bcrypt";
    import type { IUserRepository } from "../repositories/IUserRepository.js";

    //CLASSE RESPONSÁVEL PELAS OPERAÇÕES DE AUTENTICAÇÃO/CADASTRO DE USÚARIOS
    export class AuthController {
        private userRepository: IUserRepository;//Referência privada do repositório de usuários

        constructor(userRepository: IUserRepository){//Recebe o repositório via injeção de dependência
            this.userRepository = userRepository;//Armazena o repositório na instância da classe
        }

        register = async (req: Request, res: Response): Promise<Response> => {
            try{
                const { name, email, password } = req.body;//Extraindo esses dados do corpo da req.

                if(!name || !email || !password ){
                    return res.status(400).json({
                        message: "Nome, email e senha são obrigatórios."
                    });
                }
                if(password.length < 6){
                    return res.status(400).json({
                        message: "A senha deve ter pelo menos 6 caracteres."
                    })
                }
                const patternEmail = String(email).trim().toLowerCase();//Padroniza email sem espaços e em minúsculo
                const userAlreadyExists = await this.userRepository.findByEmail(patternEmail);
                
                if(userAlreadyExists{
                    return res.status(400).json({
                        message: "Usuário já cadastrado."
                    });
                })
            }catch{

            }
        }
    }
