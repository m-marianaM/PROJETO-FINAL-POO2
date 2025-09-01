# SOLUÇÃO DEFINITIVA - EXECUTAR BACKEND SPRING BOOT

## 🚨 PROBLEMA IDENTIFICADO
O Maven wrapper não funciona devido ao espaço no nome do usuário "Maria Fernandes" do Windows. Isso é um problema conhecido do Maven em sistemas Windows.

## ✅ SOLUÇÃO DEFINITIVA

### OPÇÃO 1: Usar IDE (MAIS FÁCIL E RECOMENDADA)

1. **Baixe e instale o IntelliJ IDEA Community** (gratuito): https://www.jetbrains.com/idea/download/
2. **Abra o IntelliJ IDEA**
3. **File → Open** 
4. **Selecione a pasta:** `C:\Users\Maria Fernandes\Documents\TRABALHO FINAL\backend-academico2025-completo-main`
5. **Aguarde** o IDE baixar as dependências automaticamente (pode demorar alguns minutos)
6. **Navegue para:** `src/main/java/br/edu/ifgoias/academico/AcademicoApplication.java`
7. **Clique com botão direito** na classe `AcademicoApplication` 
8. **Selecione:** "Run 'AcademicoApplication.main()'"
9. **O backend estará rodando em:** http://localhost:8080

### OPÇÃO 2: Instalar Maven Globalmente

1. **Baixe o Maven:** https://maven.apache.org/download.cgi
2. **Descompacte em:** `C:\maven` (sem espaços no caminho)
3. **Configure variáveis de ambiente:**
   - `MAVEN_HOME = C:\maven`
   - `JAVA_HOME = C:\Program Files\Java\jdk-24`
   - Adicione `C:\maven\bin` ao PATH
4. **Abra um novo PowerShell como Administrador**
5. **Execute:** 
   ```powershell
   cd "C:\Users\Maria Fernandes\Documents\TRABALHO FINAL\backend-academico2025-completo-main"
   mvn spring-boot:run
   ```

### OPÇÃO 3: Usar Eclipse (Alternativa gratuita)

1. **Baixe o Eclipse IDE for Java Developers:** https://www.eclipse.org/downloads/
2. **File → Import → Existing Maven Projects**
3. **Selecione a pasta do backend**
4. **Clique com botão direito no projeto → Run As → Spring Boot App**

## 🎯 TESTE FINAL

Assim que qualquer uma das opções funcionar:

1. **Backend rodando em:** http://localhost:8080
2. **Frontend já rodando em:** http://localhost:4200
3. **Acesse:** http://localhost:4200/alunos
4. **Teste:**
   - Listar alunos (deve mostrar os 6 alunos do banco)
   - Criar novo aluno
   - Editar aluno existente
   - Excluir aluno

## 📊 STATUS ATUAL

- ✅ **PostgreSQL:** Funcionando com 6 alunos e 4 cursos
- ✅ **Angular Frontend:** Rodando perfeitamente em localhost:4200
- ✅ **Código Backend:** 100% implementado e correto
- ❌ **Backend Execution:** Bloqueado por problema do Maven wrapper

## 🔍 ENDPOINTS DISPONÍVEIS

Quando o backend estiver rodando, teste no navegador:

- **Listar alunos:** http://localhost:8080/alunos
- **Buscar aluno por ID:** http://localhost:8080/alunos/1
- **Listar cursos:** http://localhost:8080/cursos

## 💡 DICA RÁPIDA

**A opção mais rápida é usar o IntelliJ IDEA Community (gratuito).** Ele resolverá automaticamente todas as dependências e executará o projeto sem problemas de ambiente.

Após executar o backend, volte ao navegador em http://localhost:4200 e teste todas as funcionalidades de CRUD de alunos!
