import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';

import { CursoServiceMock } from '../services/curso-mock.service';
import { AlunoServiceMock } from '../services/aluno-mock.service';
import { Curso } from '../models/curso.model';
import { Aluno } from '../models/aluno.model';
import { Page } from '../models/page.model';
import { ConfirmDialogComponent, ConfirmDialogData } from '../confirm-dialog/confirm-dialog.component';


@Component({
  selector: 'app-curso.component',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    MatIconButton,
    MatIcon,
    MatCardModule,
    MatDividerModule,
    MatTooltipModule,
  ],
  templateUrl: './curso.component.html',
  styleUrls: ['./curso.component.css']
})

export class CursoComponent implements OnInit {

  cursos: Curso[] = [];
  alunos: Aluno[] = [];
  displayedCursos: string[] = ['idCurso', 'nomeCurso', 'cargaHoraria', 'modalidade', 'status', 'alunosMatriculados', 'update', 'delete'];
  currentPage: number = 0;
  pageSize: number = 5;
  totalElements: number = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private cursoService: CursoServiceMock, 
    private alunoService: AlunoServiceMock,
    private router: Router, 
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.getCursoList();
    this.getAlunosList();
  }

  getCursoList(page: number = 0, search: string = ''): void {
    this.cursoService.getCursos(page, this.pageSize, search).subscribe({
      next: dados => {
        this.cursos = dados.content;
        this.totalElements = dados.totalElements;
        this.currentPage = dados.page;
        // Atualiza a lista de alunos sempre que os cursos são carregados
        this.getAlunosList();
      },
      error: erro => console.error(erro),
    });
  }

  getAlunosList(): void {
    this.alunoService.buscarTodos(0, 1000).subscribe({
      next: (dados: Page<Aluno>) => {
        this.alunos = dados.content;
        console.log('🎓 Alunos carregados:', this.alunos.length);
        console.log('📋 Dados dos alunos:', this.alunos.map(a => ({ 
          id: a.idaluno, 
          nome: a.nome, 
          cursos: a.cursos,
          status: a.statusMatricula 
        })));
      },
      error: (erro: any) => console.error(erro),
    });
  }

  getAlunosMatriculados(idCurso: number): string {
    // Busca o curso pelo ID na lista atual
    const curso = this.cursos.find(c => c.idCurso === idCurso);
    if (!curso) {
      console.log('⚠️ Curso não encontrado para ID:', idCurso);
      return '0 alunos';
    }
    
    // Usa a propriedade alunosMatriculados do curso (dados reais do banco)
    const count = curso.alunosMatriculados || 0;
    console.log(`👥 Curso "${curso.nomeCurso}": ${count} alunos matriculados`);
    
    return count === 1 ? '1 aluno' : `${count} alunos`;
  }

  filtrarCursos(event: Event): void {
    const valor = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.getCursoList(0, valor); // Reinicia a paginação
  }

  onPaginateChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.getCursoList(event.pageIndex);
  }

  deletarCurso(delcurso: Curso) {
    const dialogData: ConfirmDialogData = {
      title: 'Confirmar a exclusão',
      message: `Tem certeza que deseja excluir o curso "${delcurso.nomeCurso}"?`,
      confirmText: 'Sim, excluir',
      cancelText: 'Cancelar',
      confirmColor: 'secondary'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cursoService.deleteCurso(delcurso.idCurso).subscribe({
          next: () => {
            this.getCursoList(this.currentPage);
          }
        });
      }
    });
  }

  novoCurso() {
    this.router.navigate(['/curso-novo']);
  }

  editarCurso(curso: Curso) {
    console.log('🔗 Navegando para editar curso:', curso.idCurso);
    this.router.navigate([`/curso-editar/${curso.idCurso}`]);
  }
}