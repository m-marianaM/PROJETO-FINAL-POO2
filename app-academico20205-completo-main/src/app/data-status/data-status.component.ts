import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-data-status',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <mat-card class="data-status-card">
      <mat-card-header>
        <mat-card-title>
          <mat-icon>storage</mat-icon>
          Status dos Dados
        </mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="status-item">
          <mat-icon class="success-icon">check_circle</mat-icon>
          <span>Alunos salvos: {{alunosCount}}</span>
        </div>
        <div class="status-item">
          <mat-icon class="success-icon">check_circle</mat-icon>
          <span>Cursos salvos: {{cursosCount}}</span>
        </div>
        <div class="storage-info">
          <small>💾 Os dados estão sendo salvos no navegador (localStorage)</small>
        </div>
      </mat-card-content>
      <mat-card-actions>
        <button mat-button (click)="clearData()" color="warn">
          <mat-icon>delete</mat-icon>
          Limpar Dados
        </button>
        <button mat-button (click)="refreshData()">
          <mat-icon>refresh</mat-icon>
          Atualizar
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .data-status-card {
      margin: 16px;
      max-width: 400px;
    }
    
    .status-item {
      display: flex;
      align-items: center;
      margin: 8px 0;
      gap: 8px;
    }
    
    .success-icon {
      color: #4caf50;
    }
    
    .storage-info {
      margin-top: 16px;
      padding: 8px;
      background-color: #f5f5f5;
      border-radius: 4px;
    }
    
    mat-card-title {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `]
})
export class DataStatusComponent implements OnInit {
  alunosCount = 0;
  cursosCount = 0;

  ngOnInit() {
    this.refreshData();
  }

  refreshData() {
    const alunos = localStorage.getItem('alunos_academico');
    const cursos = localStorage.getItem('cursos_academico');
    
    this.alunosCount = alunos ? JSON.parse(alunos).length : 0;
    this.cursosCount = cursos ? JSON.parse(cursos).length : 0;
  }

  clearData() {
    if (confirm('Tem certeza que deseja limpar todos os dados salvos?')) {
      localStorage.removeItem('alunos_academico');
      localStorage.removeItem('cursos_academico');
      this.refreshData();
      alert('Dados limpos! Recarregue a página para ver os dados iniciais.');
    }
  }
}
