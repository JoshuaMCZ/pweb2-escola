export class CursosController {
    constructor(service) {
        this.service = service;
        this.atualizarCurso = this.atualizarCurso.bind(this);
        this.listarCursos = this.listarCursos.bind(this);
        this.criarCurso = this.criarCurso.bind(this);
        this.buscaPorID = this.buscarPorId.bind(this);
    }


    async listarCursos(req, res){
        res.json(await this.service.listarTodos()); 
    }

    async buscaPorID(req, res) {
        const id = Number(req.params.id);
        res.json(await this.service.buscarPorId(id));
    }

    async criarCurso(req, res) {
        const dados = req.body;
        const novo = await this.service.criar(novo)
        res.status(201).json(novo);
    }

    atualizarCurso(req, res) {
        const id = Number(req.params.id);
        
        const curso = cursos.find(c => c.id === id);
        if(!curso) {
            return res.status(400).json({ error: "Curso não encontrado" })
        }

        curso.nome = nome;
        curso.cargaHoraria = cargaHoraria;
        curso.nivel = nivel;
        curso.preco = preco;
        curso.ativo = ativo;

        res.status(200).json(novo);
    }
}