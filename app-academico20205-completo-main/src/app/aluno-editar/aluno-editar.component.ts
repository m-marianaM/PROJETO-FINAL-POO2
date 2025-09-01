import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  selector: 'app-aluno-editar',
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
  templateUrl: './aluno-editar.component.html',
  styleUrls: ['./aluno-editar.component.css']
})
export class AlunoEditarComponent implements OnInit {

  alunoForm: FormGroup;
  alunoId: number = 0;
  cursosDisponiveis: string[] = [];

  constructor(
    private fb: FormBuilder,
    private alunoService: AlunoServiceMock,
    private router: Router,
    private rotaAtiva: ActivatedRoute,
    private dialog: MatDialog
  ) {
    this.alunoForm = this.fb.group({
      nome: ['', [Validators.required]],
      sexo: ['', [Validators.required]],
      dt_nasc: ['', [Validators.required]],
      statusMatricula: ['ATIVA', [Validators.required]],
      cursos: [[]]
    });
  }

  ngOnInit(): void {
    this.alunoId = Number(this.rotaAtiva.snapshot.paramMap.get('id'));
    this.carregarCursosDisponiveis();
    this.getAluno();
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

  getAluno() {
    this.alunoService.buscarPorId(this.alunoId).subscribe({
      next: (aluno: Aluno) => {
        this.alunoForm.patchValue({
          nome: aluno.nome,
          sexo: aluno.sexo,
          dt_nasc: new Date(aluno.dt_nasc),
          statusMatricula: aluno.statusMatricula || 'ATIVA',
          cursos: aluno.cursos || []
        });
      },
      error: (erro: any) => {
        console.error(erro);
      }
    });
  }

  atualizarAluno() {
    if (this.alunoForm.valid) {
      const formValue = this.alunoForm.value;
      
      // Converter data para formato ISO string
      const aluno: Aluno = {
        idaluno: this.alunoId,
        nome: formValue.nome,
        sexo: formValue.sexo,
        dt_nasc: formValue.dt_nasc ? formValue.dt_nasc.toISOString().split('T')[0] : '',
        statusMatricula: formValue.statusMatricula,
        cursos: formValue.cursos || []
      };

      const dialogData: ConfirmDialogData = {
        title: 'Confirmar atualização',
        message: `Tem certeza que deseja atualizar os dados do aluno "${aluno.nome}"?`,
        confirmText: 'Sim, atualizar',
        cancelText: 'Cancelar',
        confirmColor: 'primary'
      };

      const dialogRef = this.dialog.open(ConfirmDialogComponent, {
        width: '400px',
        data: dialogData
      });

      dialogRef.afterClosed().subscribe((result: any) => {
        if (result) {
          this.alunoService.atualizar(this.alunoId, aluno).subscribe({
            next: () => {
              this.router.navigate(['/aluno']);
            },
            error: (err: any) => {
              console.error('Erro ao atualizar aluno:', err);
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
