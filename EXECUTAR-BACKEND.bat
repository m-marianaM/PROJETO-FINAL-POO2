@echo off
echo ========================================
echo EXECUTANDO BACKEND SPRING BOOT
echo ========================================
echo.

REM Navegar para o diretorio do projeto
cd /d "C:\Users\Maria Fernandes\Documents\TRABALHO FINAL\backend-academico2025-completo-main"
echo Diretorio atual: %CD%

echo.
echo === TENTATIVA 1: Maven wrapper direto ===
call mvnw.cmd spring-boot:run 2>nul
if %errorlevel% equ 0 goto :success

echo.
echo === TENTATIVA 2: CMD com Maven wrapper ===
cmd /c "mvnw.cmd spring-boot:run" 2>nul
if %errorlevel% equ 0 goto :success

echo.
echo === TENTATIVA 3: Java direto com classpath ===
if exist "target\classes" (
    echo Tentando executar com Java direto...
    java -cp "target\classes" br.edu.ifgoias.academico.AcademicoApplication 2>nul
    if %errorlevel% equ 0 goto :success
)

echo.
echo === TENTATIVA 4: Copiar para diretorio sem espacos ===
if not exist "C:\backend-simple" (
    echo Copiando projeto para C:\backend-simple...
    xcopy /E /I /Q "." "C:\backend-simple" >nul 2>&1
)

cd /d "C:\backend-simple"
echo Executando do diretorio: %CD%
call mvnw.cmd spring-boot:run 2>nul
if %errorlevel% equ 0 goto :success

echo.
echo ========================================
echo TODAS AS TENTATIVAS FALHARAM
echo ========================================
echo.
echo SOLUCAO RECOMENDADA:
echo 1. Baixe IntelliJ IDEA Community (gratuito)
echo 2. File -^> Open -^> Selecione a pasta do backend
echo 3. Execute AcademicoApplication.java
echo.
echo OU instale Maven globalmente:
echo 1. Baixe de https://maven.apache.org/download.cgi
echo 2. Configure MAVEN_HOME e PATH
echo 3. Execute: mvn spring-boot:run
echo.
goto :end

:success
echo.
echo ========================================
echo BACKEND INICIADO COM SUCESSO!
echo ========================================
echo Backend rodando em: http://localhost:8080
echo Frontend rodando em: http://localhost:4200
echo.
echo Teste os endpoints:
echo - http://localhost:8080/alunos
echo - http://localhost:8080/cursos
echo.

:end
pause
