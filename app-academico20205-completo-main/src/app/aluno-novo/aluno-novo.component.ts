import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

import { Aluno } from '../models/aluno.model';
import { AlunoServiceMock } from '../services/aluno-mock.service';
import { ConfirmDialogComponent, ConfirmDialogData } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-aluno-novo',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule,
    MatDividerModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './aluno-novo.component.html',
  styleUrls: ['./aluno-novo.component.css']
})
export class AlunoNovoComponent {

  alunoForm: FormGroup;
  cursosDisponiveis: string[] = [];

  constructor(
    private fb: FormBuilder,
    private alunoService: AlunoServiceMock, 
    private router: Router, 
    private dialog: MatDialog
  ) {
    this.alunoForm = this.fb.group({
      nome: ['', [Validators.required]],
      sexo: ['', [Validators.required]],
      dt_nasc: ['', [Validators.required]],
      statusMatricula: ['ATIVA', [Validators.required]],
      cursos: [[]]
    });
    this.carregarCursosDisponiveis();
  }

  carregarCursosDisponiveis(): void {
    this.alunoService.getCursosDisponiveis().subscribe({
      next: (cursos: string[]) => {
        this.cursosDisponiveis = cursos;
      },
      error: (erro: any) => {
        console.error('Erro ao carregar cursos:', erro);
      }
    });
  }

  inserirAluno() {
    if (this.alunoForm.valid) {
      const formValue = this.alunoForm.value;
      
      // Converter data para formato ISO string
      const aluno: Aluno = {
        nome: formValue.nome,
        sexo: formValue.sexo, // Já está correto (M/F)
        dt_nasc: formValue.dt_nasc ? formValue.dt_nasc.toISOString().split('T')[0] : '',
        statusMatricula: formValue.statusMatricula,
        cursos: formValue.cursos || []
      };

      const dialogData: ConfirmDialogData = {
        title: 'Confirmar inclusão',
        message: `Tem certeza que deseja incluir o aluno "${aluno.nome}"?`,
        confirmText: 'Sim, incluir',
        cancelText: 'Cancelar',
        confirmColor: 'secondary'
      };

      const dialogRef = this.dialog.open(ConfirmDialogComponent, {
        width: '400px',
        data: dialogData
      });

      dialogRef.afterClosed().subscribe((result: any) => {
        if (result) {
          this.alunoService.inserir(aluno).subscribe({
            next: () => {
              this.router.navigate(['/aluno']);
            },
            error: (err: any) => {
              console.error('Erro ao incluir aluno:', err);
            }
          });
        }
      });
    }
  }

  cancelar() {
    this.router.navigate(['/aluno']);
  }
}
