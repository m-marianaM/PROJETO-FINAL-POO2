import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Aluno } from '../models/aluno.model';
import { Page } from '../models/page.model';

@Injectable({
  providedIn: 'root'
})
export class AlunoServiceMock {

  private readonly STORAGE_KEY = 'alunos_academico';
  private nextId = 7;

  constructor(private http: HttpClient) { 
    this.initializeData();
  }

  private initializeData(): void {
    // Força reinicialização para carregar novos dados
    localStorage.removeItem(this.STORAGE_KEY);
    
    const alunosIniciais: Aluno[] = [
        { 
          idaluno: 1, 
          nome: 'Maria Silva Santos', 
          sexo: 'F', 
          dt_nasc: '2010-01-03',
          cursos: ['Banco de Dados', 'Programação Orientada a Objetos'],
          cursosIds: [1, 4],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 2, 
          nome: 'João Oliveira Costa', 
          sexo: 'M', 
          dt_nasc: '2020-10-30',
          cursos: ['Banco de Dados', 'Programação Orientada a Objetos'],
          cursosIds: [1, 4],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 3, 
          nome: 'Pedro Henrique Alves', 
          sexo: 'M', 
          dt_nasc: '1998-12-08',
          cursos: ['Estrutura de Dados'],
          cursosIds: [2],
          statusMatricula: 'TRANCADA'
        },
        { 
          idaluno: 4, 
          nome: 'José Eduardo Lima', 
          sexo: 'M', 
          dt_nasc: '2005-06-01',
          cursos: ['Estrutura de Dados'],
          cursosIds: [2],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 5, 
          nome: 'Ana Carolina Pereira', 
          sexo: 'F', 
          dt_nasc: '1976-08-12',
          cursos: ['Programação Web'],
          cursosIds: [3],
          statusMatricula: 'CANCELADA'
        },
        { 
          idaluno: 6, 
          nome: 'Carol Rodrigues', 
          sexo: 'F', 
          dt_nasc: '1995-11-21',
          cursos: ['Programação Web'],
          cursosIds: [3],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 7, 
          nome: 'Joana Silva', 
          sexo: 'F', 
          dt_nasc: '1998-12-26',
          cursos: ['Gestão de Projetos'],
          cursosIds: [5],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 8, 
          nome: 'Lucas Fernandes Silva', 
          sexo: 'M', 
          dt_nasc: '2001-03-15',
          cursos: ['Inteligência Artificial', 'Análise de Dados', 'Banco de Dados'],
          cursosIds: [6, 9, 1],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 9, 
          nome: 'Isabella Santos Costa', 
          sexo: 'F', 
          dt_nasc: '1999-07-22',
          cursos: ['Inteligência Artificial', 'Segurança da Informação', 'Estrutura de Dados'],
          cursosIds: [6, 7, 2],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 10, 
          nome: 'Rafael Oliveira Lima', 
          sexo: 'M', 
          dt_nasc: '2000-11-08',
          cursos: ['Desenvolvimento Mobile', 'Redes de Computadores', 'Programação Web'],
          cursosIds: [8, 10, 3],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 11, 
          nome: 'Gabriela Pereira Souza', 
          sexo: 'F', 
          dt_nasc: '2002-01-30',
          cursos: ['Segurança da Informação', 'Análise de Dados', 'Programação Orientada a Objetos'],
          cursosIds: [7, 9, 4],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 12, 
          nome: 'Matheus Rodrigues Alves', 
          sexo: 'M', 
          dt_nasc: '1997-09-12',
          cursos: ['Desenvolvimento Mobile', 'Arquitetura de Software', 'Gestão de Projetos'],
          cursosIds: [8, 11, 5],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 13, 
          nome: 'Larissa Martins Carvalho', 
          sexo: 'F', 
          dt_nasc: '2003-05-18',
          cursos: ['Inteligência Artificial', 'Redes de Computadores', 'Banco de Dados'],
          cursosIds: [6, 10, 1],
          statusMatricula: 'TRANCADA'
        },
        { 
          idaluno: 14, 
          nome: 'Bruno Costa Santos', 
          sexo: 'M', 
          dt_nasc: '1998-12-03',
          cursos: ['Segurança da Informação', 'Arquitetura de Software', 'Estrutura de Dados'],
          cursosIds: [7, 11, 2],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 15, 
          nome: 'Camila Silva Fernandes', 
          sexo: 'F', 
          dt_nasc: '2001-08-25',
          cursos: ['Desenvolvimento Mobile', 'Análise de Dados', 'Programação Web'],
          cursosIds: [8, 9, 3],
          statusMatricula: 'ATIVA'
        },
        { 
          idaluno: 16, 
          nome: 'Diego Almeida Rocha', 
          sexo: 'M', 
          dt_nasc: '2000-04-10',
          cursos: ['Redes de Computadores', 'Arquitetura de Software', 'Programação Orientada a Objetos'],
          cursosIds: [10, 11, 4],
          statusMatricula: 'CANCELADA'
        },
        { 
          idaluno: 17, 
          nome: 'Vitória Lima Nascimento', 
          sexo: 'F', 
          dt_nasc: '1999-10-14',
          cursos: ['Inteligência Artificial', 'Segurança da Informação', 'Gestão de Projetos'],
          cursosIds: [6, 7, 5],
          statusMatricula: 'ATIVA'
        }
      ];
      this.saveToStorage(alunosIniciais);
      this.nextId = 18;
      console.log('🔄 Dados de alunos inicializados com 17 alunos');
  }

  private getFromStorage(): Aluno[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage(alunos: Aluno[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(alunos));
    console.log('✅ Alunos salvos no localStorage:', alunos.length, 'registros');
  }

  // Simula buscar todos os alunos do backend
  buscarTodos(page: number = 0, size: number = 10, nome?: string): Observable<Page<Aluno>> {
    const allAlunos = this.getFromStorage();
    let filteredAlunos = allAlunos;
    
    if (nome) {
      filteredAlunos = allAlunos.filter(aluno => 
        aluno.nome.toLowerCase().includes(nome.toLowerCase())
      );
    }

    const startIndex = page * size;
    const endIndex = Math.min(startIndex + size, filteredAlunos.length);
    const content = filteredAlunos.slice(startIndex, endIndex);

    const pageResult: Page<Aluno> = {
      content: content,
      totalElements: filteredAlunos.length,
      totalPages: Math.ceil(filteredAlunos.length / size),
      size: size,
      page: page
    };

    console.log('📖 Buscando alunos - Total:', allAlunos.length, 'Filtrados:', filteredAlunos.length);

    // Simula delay de rede
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(pageResult);
        observer.complete();
      }, 500);
    });
  }

  // Simula buscar aluno por ID
  buscarPorId(id: number): Observable<Aluno> {
    const alunos = this.getFromStorage();
    const aluno = alunos.find(a => a.idaluno === id);
    if (aluno) {
      console.log('🔍 Aluno encontrado:', aluno);
      return of(aluno);
    }
    throw new Error('Aluno não encontrado');
  }

  // Simula criar novo aluno
  inserir(aluno: Aluno): Observable<Aluno> {
    const alunos = this.getFromStorage();
    const newAluno = { ...aluno, idaluno: this.nextId++ };
    alunos.push(newAluno);
    this.saveToStorage(alunos);
    
    console.log('➕ Novo aluno criado:', newAluno);
    
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(newAluno);
        observer.complete();
      }, 300);
    });
  }

  // Simula atualizar aluno
  atualizar(id: number, aluno: Aluno): Observable<Aluno> {
    const alunos = this.getFromStorage();
    const index = alunos.findIndex(a => a.idaluno === id);
    if (index !== -1) {
      alunos[index] = { ...aluno, idaluno: id };
      this.saveToStorage(alunos);
      
      console.log('✏️ Aluno atualizado:', alunos[index]);
      
      return new Observable(observer => {
        setTimeout(() => {
          observer.next(alunos[index]);
          observer.complete();
        }, 300);
      });
    }
    throw new Error('Aluno não encontrado');
  }

  // Simula excluir aluno
  excluir(id: number): Observable<void> {
    const alunos = this.getFromStorage();
    const index = alunos.findIndex(a => a.idaluno === id);
    if (index !== -1) {
      const alunoRemovido = alunos.splice(index, 1)[0];
      this.saveToStorage(alunos);
      
      console.log('🗑️ Aluno excluído:', alunoRemovido);
      
      return new Observable(observer => {
        setTimeout(() => {
          observer.next();
          observer.complete();
        }, 300);
      });
    }
    throw new Error('Aluno não encontrado');
  }

  // Obter todos os cursos disponíveis para seleção
  getCursosDisponiveis(): Observable<string[]> {
    const cursosDisponiveis = [
      'Banco de Dados',
      'Estrutura de Dados', 
      'Programação Web',
      'Programação Orientada a Objetos',
      'Gestão de Projetos',
      'Inteligência Artificial',
      'Segurança da Informação',
      'Desenvolvimento Mobile',
      'Análise de Dados',
      'Redes de Computadores',
      'Arquitetura de Software'
    ];
    
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(cursosDisponiveis);
        observer.complete();
      }, 200);
    });
  }

  // Obter estatísticas de matrícula por status
  getEstatisticasMatricula(): Observable<{[key: string]: number}> {
    const alunos = this.getFromStorage();
    const estatisticas = {
      ATIVA: 0,
      CANCELADA: 0,
      TRANCADA: 0,
      TOTAL: alunos.length
    };

    alunos.forEach(aluno => {
      if (aluno.statusMatricula) {
        estatisticas[aluno.statusMatricula]++;
      }
    });

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(estatisticas);
        observer.complete();
      }, 100);
    });
  }
}
