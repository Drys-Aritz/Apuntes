# Practica 1 - Docker Compose

## 1. Abrir Docker Desktop

Abre Docker Desktop y espera a que aparezca **Docker Engine running**.

## 2. Entrar en la carpeta

```powershell
Set-Location "C:\laragon\www\vscode\DAW\eba2\ejer\Practica Docker Compose 1 - Aritz Lorenzo"
```

## 3. Comprobar Docker

```powershell
docker version
docker compose version
```

## 4. Crear los secretos

Los archivos ya pueden existir. Si no existen, crealos desde PowerShell:

```powershell
New-Item -ItemType Directory -Force secrets
@"
clave-del-usuario-tienda
"@ | Set-Content -NoNewline -Encoding ascii secrets/db_password.txt

@"
clave-del-root
"@ | Set-Content -NoNewline -Encoding ascii secrets/db_root_password.txt
```

No compartas ni publiques el contenido de estos archivos.

## 5. Validar Compose

```powershell
docker compose config
```

## 6. Construir y arrancar

```powershell
docker compose up -d --build
```

## 7. Comprobar los servicios

```powershell
docker compose ps
docker compose logs db_mysql
```

Espera hasta que `db_mysql` aparezca con el estado `healthy`.

## 8. Abrir la aplicacion

Abre:

```text
http://localhost:8080
```

Debe aparecer una tabla con los productos de `tienda_db`.

## 9. Entrar en MySQL

```powershell
docker compose exec db_mysql mysql -u tienda_user -p
```

Escribe la contraseña de `secrets/db_password.txt`.

Dentro de MySQL:

```sql
USE tienda_db;
SHOW TABLES;
SELECT * FROM productos;
EXIT;
```

## 10. Comprobar el secreto desde PHP

```powershell
docker compose exec php_app ls -l /run/secrets
docker compose exec php_app test -r /run/secrets/db_password
echo $LASTEXITCODE
```

El codigo `0` significa que PHP puede leer el secreto.

## 11. Detener la practica

```powershell
docker compose down
```

Para borrar tambien los datos de MySQL:

```powershell
docker compose down -v
```
