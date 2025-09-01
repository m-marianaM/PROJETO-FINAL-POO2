export interface Aluno {
    idaluno?: number;
    nome: string;
    sexo: string;
    dt_nasc: string; // ISO date string (YYYY-MM-DD)
    cursos?: string[]; // Lista dos nomes dos cursos matriculados
    cursosIds?: number[]; // Lista dos IDs dos cursos para edição
    statusMatricula: 'ATIVA' | 'CANCELADA' | 'TRANCADA'; // Status da matrícula do aluno
}
