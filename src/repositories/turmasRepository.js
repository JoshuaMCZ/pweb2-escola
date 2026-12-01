import { prisma } from "../config/database";

export class TurmasRepositoryPrisma {
    async listarTodos() {
        // include: traz o CURSO de cada turma (senao, viria so o cursoId - um numero).
        return prisma.turma.findMany({ orderBy: { id: "asc" }, include: { curso: true } });
    }
    
    async buscarPorCodigoSemestre(codigo, semestre) {
        // o par (codigo, semestre) é único -> vira uma chave composta no Prisma.
        return prisma. turma. findUnique({ where: { codigo_semestre: { codigo, semestre } } });
    }

    async criar(dados) {
        return prisma. turma.create({ data: dados, include: { curso: true } });
    }
}