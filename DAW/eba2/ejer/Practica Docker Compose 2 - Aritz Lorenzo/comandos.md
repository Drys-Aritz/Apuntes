# Practica 2 - Docker Compose con phpMyAdmin

## 1. Abrir Docker Desktop

Abre Docker Desktop y espera a que aparezca **Docker Engine running**.

## 2. Entrar en la carpeta

```powershell
Set-Location "C:\laragon\www\vscode\DAW\eba2\ejer\Practica Docker Compose 2 - Aritz Lorenzo"
```

## 3. Comprobar Docker

```powershell
docker version
docker compose version
```

## 4. Crear los secretos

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

## 5. Validar, construir y arrancar

```powershell
docker compose config
docker compose up -d --build
```

## 6. Comprobar los servicios

```powershell
docker compose ps
docker compose logs -f
```

Pulsa `Ctrl+C` para salir de los logs continuos.

Espera hasta que `db_mysql` aparezca como `healthy`. Deben aparecer cuatro servicios: `db_mysql`, `php_app`, `web_nginx` y `phpmyadmin`.

## 7. Abrir la aplicacion PHP

```text
http://localhost:8080
```

Debe aparecer la tabla de productos.

## 8. Abrir phpMyAdmin

```text
http://localhost:8081
```

Datos de acceso como usuario normal:

```text
Servidor: db_mysql
Usuario: tienda_user
Contraseña: contenido de db_password.txt
```

Datos de acceso como administrador:

```text
Servidor: db_mysql
Usuario: root
Contraseña: contenido de db_root_password.txt
```

## 9. Comprobar los datos

Dentro de phpMyAdmin:

1. Selecciona `tienda_db`.
2. Selecciona `productos`.
3. Pulsa **Examinar**.
4. Comprueba los cinco registros.

Tambien puedes ejecutar:

```sql
SELECT * FROM tienda_db.productos;
```

## 10. Comandos utiles

```powershell
docker compose logs phpmyadmin
docker compose restart phpmyadmin
docker compose ps
```

## 11. Detener la practica

```powershell
docker compose down
```

Para borrar los datos de MySQL:

```powershell
docker compose down -v
docker compose up -d --build
```
