@echo off
cd /d "C:\Users\Maria Fernandes\Documents\TRABALHO FINAL\backend-academico2025-completo-main"
echo Iniciando backend Spring Boot...
echo.

REM Usando Java diretamente para executar o jar compilado
if exist "target\classes" (
    echo Executando a partir das classes compiladas...
    java -cp "target\classes;target\*" br.edu.ifgoias.academico.AcademicoApplication
) else (
    echo Classes nao encontradas. Tentando executar jar...
    if exist "target\*.jar" (
        java -jar target\*.jar
    ) else (
        echo Nenhum jar encontrado. Execute 'mvn package' primeiro.
        pause
    )
)

pause
