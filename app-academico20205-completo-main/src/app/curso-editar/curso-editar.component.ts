import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { Curso } from '../models/curso.model';
import { CursoServiceMock } from '../services/curso-mock.service';

import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

import { FormsModule } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';

import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent, ConfirmDialogData } from '../confirm-dialog/confirm-dialog.component';


@Component({
  selector: 'app-curso-editar',
  standalone: true,
  imports: [
    FormsModule,
    MatFormField,
    MatInput,
    MatLabel,
    MatIcon,
    MatCardModule,
    MatDividerModule,
  ],
  templateUrl: './curso-editar.component.html',
  styleUrls: ['./curso-editar.component.css']
})

export class CursoEditarComponent implements OnInit {

  curso: Curso = {} as Curso;

  constructor(private cursoservice: CursoServiceMock,
    private router: Router,
    private rotaAtiva: ActivatedRoute,
    private dialog: MatDialog) { }

  ngOnInit(): void {
    this.getCurso(this.rotaAtiva.snapshot.paramMap.get('id'));
  }

  getCurso(id: any) {
    if (!id) {
      console.error('ID do curso não fornecido');
      this.router.navigate(['/curso']);
      return;
    }

    this.cursoservice.getCursoById(id).subscribe({
      next: (dado) => {
        this.curso = dado;
        console.log('📝 Curso carregado para edição:', dado);
      },
      error: (erro) => {
        console.error('❌ Erro ao carregar curso:', erro);
        this.router.navigate(['/curso']);
      }
    });
  }


  atualizar() {
    if (!this.curso.idCurso) {
      console.error('❌ ID do curso não está definido');
      return;
    }

    if (!this.curso.nomeCurso || this.curso.nomeCurso.trim() === '') {
      console.error('❌ Nome do curso é obrigatório');
      return;
    }

    const dialogData: ConfirmDialogData = {
      title: 'Confirmar atualização',
      message: `Tem certeza que deseja atualizar os dados do curso "${this.curso.nomeCurso}"?`,
      confirmText: 'Sim, atualizar',
      cancelText: 'Cancelar',
      confirmColor: 'primary'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('🔄 Iniciando atualização do curso:', this.curso);
        
        this.cursoservice.updateCurso(this.curso.idCurso, this.curso).subscribe({
          next: (cursoAtualizado) => {
            console.log('✅ Curso atualizado com sucesso:', cursoAtualizado);
            this.router.navigate(['/curso']);
          },
          error: (err) => {
            console.error('❌ Erro ao atualizar curso:', err);
            alert('Erro ao atualizar curso. Verifique o console para mais detalhes.');
          }
        });
      }
    });
  }

  cancelar() {
    this.router.navigate(['/curso']);
  }
}
