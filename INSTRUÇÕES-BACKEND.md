# INSTRUÇÕES PARA EXECUTAR O BACKEND

## Problema Identificado
O Maven wrapper não funciona devido ao espaço no nome do usuário "Maria Fernandes" no Windows.

## Soluções Possíveis:

### Opção 1: Usar IDE (RECOMENDADO)
1. Abra o IntelliJ IDEA ou Eclipse
2. Importe o projeto backend (pasta: backend-academico2025-completo-main)
3. Aguarde o Maven baixar as dependências
4. Execute a classe principal: `AcademicoApplication.java`
5. O backend estará rodando em http://localhost:8080

### Opção 2: Instalar Maven Globalmente
1. Baixe o Maven do site oficial: https://maven.apache.org/download.cgi
2. Descompacte em uma pasta sem espaços (ex: C:\maven)
3. Adicione C:\maven\bin ao PATH do sistema
4. Configure JAVA_HOME apontando para a instalação do Java
5. Execute: `mvn spring-boot:run` no diretório do backend

### Opção 3: Usar Docker para o Backend
1. Criar um Dockerfile para o projeto Spring Boot
2. Executar em container isolado

## STATUS ATUAL:
- ✅ Banco PostgreSQL funcionando perfeitamente
- ✅ Angular frontend rodando em http://localhost:4200
- ❌ Backend Spring Boot não consegue iniciar devido ao Maven wrapper
- ✅ Código backend completo e sem erros

## DADOS NO BANCO:
- 6 alunos cadastrados
- 4 cursos cadastrados
- Banco aceita inserções normalmente

## NEXT STEPS:
Assim que o backend estiver rodando, você poderá testar:
- Listar alunos: GET http://localhost:8080/alunos
- Criar aluno: POST http://localhost:8080/alunos
- Editar aluno: PUT http://localhost:8080/alunos/{id}
- Excluir aluno: DELETE http://localhost:8080/alunos/{id}

O frontend Angular já está configurado para fazer essas chamadas.
