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