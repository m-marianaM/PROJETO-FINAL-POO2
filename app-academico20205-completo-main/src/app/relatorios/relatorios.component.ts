import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AlunoServiceMock } from '../services/aluno-mock.service';
import { CursoServiceMock } from '../services/curso-mock.service';
import { Aluno } from '../models/aluno.model';
import { Page } from '../models/page.model';

@Component({
  selector: 'app-relatorios',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatDividerModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './relatorios.component.html',
  styleUrls: ['./relatorios.component.css']
})
export class RelatoriosComponent implements OnInit {

  totalAlunos: number = 0;
  totalCursos: number = 0;
  totalMatriculas: number = 0;
  matriculasAtivas: number = 0;
  matriculasCanceladas: number = 0;
  matriculasTrancadas: number = 0;
  cursoMaisPopular: string = '';
  carregando: boolean = true;

  constructor(
    private router: Router,
    private alunoService: AlunoServiceMock,
    private cursoService: CursoServiceMock
  ) {}

  ngOnInit(): void {
    this.carregarEstatisticas();
  }

  carregarEstatisticas(): void {
    this.carregando = true;
    
    // Carrega estatísticas de alunos
    this.alunoService.buscarTodos(0, 1000).subscribe({
      next: (dados: Page<Aluno>) => {
        this.totalAlunos = dados.totalElements;
        
        // Conta total de matrículas
        this.totalMatriculas = dados.content.reduce((total: number, aluno: Aluno) => {
          return total + (aluno.cursosIds ? aluno.cursosIds.length : 0);
        }, 0);

        // Conta matrículas por status
        this.matriculasAtivas = dados.content.filter(aluno => aluno.statusMatricula === 'ATIVA').length;
        this.matriculasCanceladas = dados.content.filter(aluno => aluno.statusMatricula === 'CANCELADA').length;
        this.matriculasTrancadas = dados.content.filter(aluno => aluno.statusMatricula === 'TRANCADA').length;

        // Encontra curso mais popular
        this.encontrarCursoMaisPopular(dados.content);
        this.carregando = false;
      },
      error: (erro: any) => {
        console.error('Erro ao carregar alunos:', erro);
        this.carregando = false;
      }
    });

    // Carrega estatísticas de cursos
    this.cursoService.getCursos(0, 1000).subscribe({
      next: (dados: any) => {
        this.totalCursos = dados.totalElements;
      },
      error: (erro: any) => console.error('Erro ao carregar cursos:', erro)
    });
  }

  encontrarCursoMaisPopular(alunos: Aluno[]): void {
    const contadorCursos: { [key: number]: number } = {};
    
    alunos.forEach(aluno => {
      if (aluno.cursosIds) {
        aluno.cursosIds.forEach((cursoId: number) => {
          contadorCursos[cursoId] = (contadorCursos[cursoId] || 0) + 1;
        });
      }
    });

    let maxCount = 0;
    let cursoMaisPopularId = 0;
    
    for (const cursoId in contadorCursos) {
      if (contadorCursos[cursoId] > maxCount) {
        maxCount = contadorCursos[cursoId];
        cursoMaisPopularId = parseInt(cursoId);
      }
    }

    if (cursoMaisPopularId > 0) {
      this.cursoService.getCursoById(cursoMaisPopularId).subscribe({
        next: (curso) => {
          this.cursoMaisPopular = `${curso.nomeCurso} (${maxCount} ${maxCount === 1 ? 'aluno' : 'alunos'})`;
        },
        error: () => {
          this.cursoMaisPopular = 'Nenhum curso com matrículas';
        }
      });
    } else {
      this.cursoMaisPopular = 'Nenhum curso com matrículas';
    }
  }

  // Métodos auxiliares para cálculos
  getTaxaMatricula(): number {
    return this.totalAlunos > 0 ? (this.totalMatriculas / this.totalAlunos) * 100 : 0;
  }

  getMediaMatriculasPorCurso(): number {
    return this.totalCursos > 0 ? this.totalMatriculas / this.totalCursos : 0;
  }

  getPercentualAtivas(): number {
    return this.totalAlunos > 0 ? (this.matriculasAtivas / this.totalAlunos) * 100 : 0;
  }

  getPercentualCanceladas(): number {
    return this.totalAlunos > 0 ? (this.matriculasCanceladas / this.totalAlunos) * 100 : 0;
  }

  getPercentualTrancadas(): number {
    return this.totalAlunos > 0 ? (this.matriculasTrancadas / this.totalAlunos) * 100 : 0;
  }

  voltar(): void {
    this.router.navigate(['/home']);
  }
}
