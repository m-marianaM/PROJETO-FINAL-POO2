@echo off
chdir /d "C:\Users\Maria Fernandes\Documents\TRABALHO FINAL\backend-academico2025-completo-main"
echo Iniciando Spring Boot backend...
echo Diretorio atual: %CD%
echo.

REM Tentativa 1: Maven wrapper
echo === Tentando Maven wrapper ===
if exist "mvnw.cmd" (
    echo Encontrado mvnw.cmd, executando...
    call mvnw.cmd spring-boot:run
) else (
    echo mvnw.cmd nao encontrado
)

REM Se falhar, tentar Maven global
echo.
echo === Tentando Maven global ===
mvn spring-boot:run

pause
