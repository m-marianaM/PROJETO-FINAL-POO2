@echo off
echo Configurando ambiente Java...

REM Definir JAVA_HOME para Java 24
set JAVA_HOME=C:\Program Files\Java\jdk-24
if not exist "%JAVA_HOME%" (
    echo Tentando localizar Java automaticamente...
    for /d %%i in ("C:\Program Files\Java\jdk*") do set JAVA_HOME=%%i
)

echo JAVA_HOME definido como: %JAVA_HOME%
set PATH=%JAVA_HOME%\bin;%PATH%

REM Navegar para diretório do projeto
cd /d "C:\Users\Maria Fernandes\Documents\TRABALHO FINAL\backend-academico2025-completo-main"
echo Diretorio atual: %CD%

REM Verificar Java
echo Verificando Java...
java -version

REM Tentar compilar sem Maven wrapper
echo.
echo === Compilando projeto ===
if exist "%JAVA_HOME%\bin\java.exe" (
    echo Java encontrado, tentando compilação manual...
    
    REM Criar diretório de saída se não existir
    if not exist "target\classes" mkdir "target\classes"
    
    REM Compilar classes principais
    echo Compilando classes Java...
    dir /s /b src\main\java\*.java > sources.txt
    "%JAVA_HOME%\bin\javac" -cp "target\classes" -d "target\classes" @sources.txt
    
    if errorlevel 1 (
        echo Erro na compilacao. Tentando Spring Boot Run...
        REM Usar Maven wrapper mesmo assim
        call mvnw.cmd spring-boot:run
    ) else (
        echo Compilacao bem-sucedida! Executando aplicacao...
        "%JAVA_HOME%\bin\java" -cp "target\classes" br.edu.ifgoias.academico.AcademicoApplication
    )
) else (
    echo Java nao encontrado em %JAVA_HOME%
)

pause
