import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCardModule, MatDividerModule, MatIconModule, MatButtonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  
  constructor(private router: Router) {}

  navigateToAlunos(): void {
    this.router.navigate(['/aluno']);
  }

  navigateToCursos(): void {
    this.router.navigate(['/curso']);
  }

  navigateToRelatorios(): void {
    this.router.navigate(['/relatorios']);
  }
}
