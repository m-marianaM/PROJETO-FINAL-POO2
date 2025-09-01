# PROJETO FINAL POO2 - Sistema Acadêmico

Sistema de gestão acadêmica desenvolvido como projeto final da disciplina de Programação Orientada a Objetos 2.

## 🎯 Características do Projeto

- **Frontend**: Angular 18+ com Material Design
- **Backend**: Spring Boot com JPA/Hibernate
- **Banco de Dados**: PostgreSQL
- **Containerização**: Docker para PostgreSQL
- **Design**: Interface moderna com tema azul

## 🏗️ Arquitetura

```
TRABALHO FINAL/
├── app-academico20205-completo-main/     # Frontend Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/               # Componentes da aplicação
│   │   │   ├── services/                 # Serviços e Mock Services
│   │   │   ├── models/                   # Modelos de dados
│   │   │   └── routes/                   # Configuração de rotas
│   │   └── styles/                       # Estilos CSS
│   └── dist/                            # Build de produção
│
└── backend-academico2025-completo-main/ # Backend Spring Boot
    ├── src/main/java/                   # Código fonte Java
    ├── src/main/resources/              # Recursos da aplicação
    └── target/                          # Build Maven
```

## 📊 Dados do Sistema

### Cursos (11 total)
1. Banco de Dados - 4 alunos matriculados
2. Estrutura de Dados - 4 alunos matriculados
3. Programação Web - 4 alunos matriculados
4. Programação Orientada a Objetos - 4 alunos matriculados
5. Gestão de Projetos - 3 alunos matriculados
6. Inteligência Artificial - 4 alunos matriculados
7. Segurança da Informação - 4 alunos matriculados
8. Desenvolvimento Mobile - 3 alunos matriculados
9. Análise de Dados - 3 alunos matriculados
10. Redes de Computadores - 3 alunos matriculados
11. Arquitetura de Software - 3 alunos matriculados

### Alunos (17 total)
- Maria Fernandes, João Silva, Lucas Oliveira, Pedro Santos
- Ana Costa, José Almeida, Carol Ribeiro, Isabella Lima
- Joana Martins, Gabriela Rocha, Rafael Cardoso, Larissa Souza
- Matheus Barbosa, Bruno Nascimento, Camila Ferreira, Vitória Campos
- Diego Monteiro

## 🚀 Como executar

### Frontend (Angular)
```bash
cd app-academico20205-completo-main
npm install
npm start
# Aplicação disponível em http://localhost:4200
```

### Backend (Spring Boot)
```bash
cd backend-academico2025-completo-main
./mvnw spring-boot:run
# API disponível em http://localhost:8080
```

### Banco de Dados (PostgreSQL)
```bash
docker run --name postgres-academico -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=jpa -p 5432:5432 -d postgres:13
```

## 🎨 Funcionalidades

- ✅ **Gestão de Cursos**: Criar, listar, editar e excluir cursos
- ✅ **Gestão de Alunos**: Cadastro completo de alunos
- ✅ **Matrículas**: Sistema de matrícula de alunos em cursos
- ✅ **Interface Responsiva**: Design moderno com Material Angular
- ✅ **Contagem Automática**: Alunos matriculados por curso em tempo real
- ✅ **Busca e Filtros**: Sistema de busca por nome de curso
- ✅ **Validações**: Formulários com validação completa

## 🔧 Tecnologias Utilizadas

### Frontend
- Angular 18+
- TypeScript
- Angular Material
- RxJS
- CSS Grid/Flexbox

### Backend
- Java 17+
- Spring Boot 3
- Spring Data JPA
- PostgreSQL Driver
- Maven

### Infraestrutura
- Docker
- PostgreSQL 13
- Git

## 👥 Desenvolvedores

**Maria Fernandes** - Desenvolvimento Full Stack

## 📝 Status do Projeto

✅ **Concluído** - Todas as funcionalidades implementadas e testadas

---

*Projeto desenvolvido como requisito para aprovação na disciplina de Programação Orientada a Objetos 2*
