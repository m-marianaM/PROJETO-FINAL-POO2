# 💾 Sistema de Persistência de Dados - Aplicação Acadêmica

## 🎯 **Como os dados são salvos**

Este sistema utiliza **LocalStorage** do navegador para simular um banco de dados, garantindo que todos os dados cadastrados sejam persistidos entre as sessões.

### 📊 **Dados Persistidos:**

1. **Alunos** 
   - Armazenados na chave: `alunos_academico`
   - Campos: ID, Nome, Sexo, Data de Nascimento

2. **Cursos**
   - Armazenados na chave: `cursos_academico` 
   - Campos: ID, Nome do Curso

### ✅ **Funcionalidades de Persistência:**

#### **ALUNOS:**
- ➕ **Criar:** Novo aluno é salvo automaticamente
- 📖 **Listar:** Dados carregados do localStorage
- ✏️ **Editar:** Alterações salvas instantaneamente  
- 🗑️ **Excluir:** Remoção persistida

#### **CURSOS:**
- ➕ **Criar:** Novo curso é salvo automaticamente
- 📖 **Listar:** Dados carregados do localStorage
- ✏️ **Editar:** Alterações salvas instantaneamente
- 🗑️ **Excluir:** Remoção persistida

### 🔍 **Como verificar os dados salvos:**

1. **Na aplicação:**
   - Acesse a página **Home** 
   - Veja o componente "Status dos Dados"
   - Mostra quantos alunos e cursos estão salvos

2. **No navegador (DevTools):**
   ```javascript
   // Abrir Console do navegador (F12)
   
   // Ver alunos salvos:
   console.log(JSON.parse(localStorage.getItem('alunos_academico')));
   
   // Ver cursos salvos:
   console.log(JSON.parse(localStorage.getItem('cursos_academico')));
   ```

3. **Logs no console:**
   - Toda operação (criar, editar, excluir) gera logs
   - Exemplos:
     - `✅ Alunos salvos no localStorage: 6 registros`
     - `➕ Novo curso criado: {idCurso: 5, nomeCurso: "Banco de Dados"}`

### 📋 **Dados iniciais:**

**Alunos (6 registros):**
1. João Silva Santos
2. Maria Oliveira Costa  
3. Pedro Henrique Alves
4. Ana Carolina Pereira
5. Carlos Eduardo Lima
6. Fernanda Rodrigues

**Cursos (4 registros):**
1. Análise e Desenvolvimento de Sistemas
2. Engenharia de Software
3. Ciência da Computação
4. Sistemas de Informação

### 🚀 **Testando a persistência:**

1. **Cadastre um novo aluno ou curso**
2. **Feche o navegador completamente**
3. **Abra novamente a aplicação** 
4. **Verificar:** Os dados continuam lá! 

### 🗑️ **Limpar dados:**

- Na página **Home**, clique em "Limpar Dados"
- Ou use o console: 
  ```javascript
  localStorage.removeItem('alunos_academico');
  localStorage.removeItem('cursos_academico');
  ```

### 🎨 **Logs coloridos no console:**

- 📖 Buscar dados
- ➕ Criar registro  
- ✏️ Editar registro
- 🗑️ Excluir registro
- ✅ Dados salvos

### 🔄 **Sincronização:**

- Todos os componentes são atualizados automaticamente
- Mudanças refletem imediatamente na interface
- Dados são salvos a cada operação

---

## 🛠️ **Implementação Técnica:**

### **Serviços Mock:**
- `AlunoServiceMock`: Gerencia dados de alunos
- `CursoServiceMock`: Gerencia dados de cursos

### **Métodos principais:**
- `getFromStorage()`: Recupera dados do localStorage
- `saveToStorage()`: Salva dados no localStorage  
- `initializeData()`: Inicializa dados padrão

### **Observables:**
- Simula comportamento de API real
- Delay artificial para simular latência de rede
- Logs detalhados de todas as operações

---

**✨ Agora seus dados são realmente salvos e persistem entre sessões!**
