@echo off
title Backend Spring Boot
echo =========================================
echo    INICIANDO BACKEND SPRING BOOT
echo =========================================
echo.

REM Configurar ambiente
set "JAVA_HOME=C:\Program Files\Java\jdk-24"
if not exist "%JAVA_HOME%" (
    echo Tentando localizar Java automaticamente...
    for /d %%i in ("C:\Program Files\Java\jdk*") do set "JAVA_HOME=%%i"
)

echo Java Home: %JAVA_HOME%
set "PATH=%JAVA_HOME%\bin;%PATH%"

REM Copiar projeto para diretorio sem espacos
echo Preparando ambiente sem espacos...
if exist "C:\backend-run" rmdir /s /q "C:\backend-run"
xcopy /E /I /Q "C:\Users\Maria Fernandes\Documents\TRABALHO FINAL\backend-academico2025-completo-main" "C:\backend-run" >nul

cd /d "C:\backend-run"
echo Diretorio de execucao: %CD%

REM Configurar variaveis para evitar problema de espacos
set "USERPROFILE=C:\temp"
set "HOME=C:\temp"
set "MAVEN_USER_HOME=C:\temp\.m2"
if not exist "C:\temp" mkdir "C:\temp"
if not exist "C:\temp\.m2" mkdir "C:\temp\.m2"

echo.
echo === TENTANDO MAVEN WRAPPER ===
call mvnw.cmd clean compile -DskipTests
if %errorlevel% neq 0 (
    echo Erro na compilacao, tentando spring-boot:run direto...
)

echo.
echo === INICIANDO SPRING BOOT ===
call mvnw.cmd spring-boot:run

echo.
echo =========================================
echo   BACKEND INICIADO EM http://localhost:8080
echo =========================================
pause
