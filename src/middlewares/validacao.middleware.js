export function validarCurso (req, res, next) {
    console.log(req.body)

    const {nome, cargaHoraria, nivel, preco, ativo} = req.body;
    const erros = [];
    if(nome.trim().length <=3 || nome.trim().length >= 80){
        erros.push("O nome do curso deve ser uma string entre 3 e 80 caracteres.");
    }
    if(cargaHoraria <= 20 || cargaHoraria >= 400){
        erros.push("A carga horária deve ser um número positivo entre 20 e 400.");
    }
    if(!["BASICO", "INTERMEDIARIO", "AVANCADO"].includes(nivel)){
        erros.push("O nível do curso deve ser 'BASICO', 'INTERMEDIARIO' ou 'AVANCADO'.");
    }
    if(preco <= 0){
        erros.push("O preço deve ser um número positivo.");
    }
    if(!typeof ativo == "boolean"){
        erros.push("O curso deve apresentar ativo 'true' ou 'false' apenas.");
    }

    if(erros.length > 0) {
        return res.status(400).json({ erros });
    }


    next();
}


const CODIGO = /^[A-Z]{2,4}-\d{3}$/; 
const SEMESTRE = /^\d{4}\.[12]$/; // ex.: POO-101
// ex.: 2026.1
export function validarTurma(req, res, next) {
    const { codigo, semestre, vagas, cursoId } = req.body;
    const erros = [];
    if (typeof codigo !== "string" || !CODIGO.test(codigo)) erros.push("codigo deve seguir o formato AA-000(ex.: POO - 101)");
    if (typeof semestre !== "string" || !SEMESTRE.test(semestre)) erros.push("semestre deve seguir o formato AAAA.N(ex.: 2026.1)");
    if (!Number.isInteger(vagas) || vagas < 1 || vagas > 60) erros.push("vagas deve ser um inteiro entre 1 e 60");
    if (!Number.isInteger(cursoId) || cursoId < 1) erros.push("cursoId deve ser um inteiro válido");
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}