//IMPORTAR O MÉTODO ROUTER DO EXPREXX (GERENCIAR ROTAS)
import { Router } from "express";

//IMPORTAR O CONTROLER DE LIVROS
import LivroController from "../controllers/livroControler.js";
import type {ILivroRepository } from "../repositories/ILivroRepository.js";
import { MongoLivroRepository } from "../repositories/MongoLivroRepository.js";
import { PostgresLivroRepository } from "../repositories/PostgresLivroRepository.js";

//IMPORTA O MIDDLEWARE (VALIDAÇÃO DE DADOS)
import { validarDados } from "../middlewares/dataValidator.js";

//IMPORTA OS SCHEMAS DO ZOD (VALIDADOR)
import { criarLivroValidator, atualizarLivroValidator } from "../../validators/livroValidator.js";


//INICIALIZAR O GERENCIADOR DE ROTAS DO EXPRESS//
const router = Router ();

//INJEÇÃO DE DEPENDENCIA: INSTANCIA O REPOSITORIO E INJETA NO CONTROLLER
const livroRepository: ILivroRepository =
    process.env.DB_TYPE === "postgres"
    ? new PostgresLivroRepository()
    : new MongoLivroRepository;


    const livroController = new LivroController(livroRepository);
    

//1º - ROTAS FIXAS E DE BUSCA
router.get("./livros", (req, res) => livroController.listar(req, res));
router.get("/livros/busca", livroController.buscarPorFiltro);

//2º - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
    router.get("/livros/:id", livroController.buscarPorId);

//3º - ROTAS DE ESCRITA E REMOÇÃO (ESTÁTICAS E DINÂMICAS)
router.post("/livros", validarDados(criarLivroValidator), LivroController.cadastrar);
router.put("/livros/:id", validarDados(criarLivroValidator), LivroController.atualizar);
router.patch("/livros/:id", validarDados(atualizarlivroValidator), LivroController.atualizarParcial);
router.delete("/livros/:id", livroController.deletar);

export default router