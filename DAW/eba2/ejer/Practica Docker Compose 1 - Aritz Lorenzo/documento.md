# Practica 1 - Docker Compose sin phpMyAdmin

**Alumno:** Aritz Lorenzo

**Asignatura:** Despliegue de aplicaciones web

**Fecha:** 30/11/2026

## 1. Objetivo

Desplegar una aplicacion PHP con una base de datos MySQL y un servidor Nginx utilizando Docker Compose.

## 2. Verificacion de Docker

Comando ejecutado:

```powershell
docker version
docker compose version
```

![Captura de Docker instalado](capturas/practica1-docker.png)

Explicacion:

Las comprobaciones confirman que Docker y Docker Compose estan disponibles.

## 3. Validacion del archivo Compose

Comando ejecutado:

```powershell
docker compose config
```

![Captura de docker compose config](capturas/practica1-config.png)

Explicacion:

El comando valida el archivo `compose.yaml` y muestra la configuracion que Docker va a utilizar.

## 4. Inicio de los contenedores

Comando ejecutado:

```powershell
docker compose up -d --build
```

![Captura de docker compose up](capturas/practica1-up.png)

Explicacion:

Se construye la imagen PHP y se crean e inician los servicios `db_mysql`, `php_app` y `web_nginx`.

## 5. Estado de los contenedores

Comando ejecutado:

```powershell
docker compose ps
```

![Captura de docker compose ps](capturas/practica1-ps.png)

Explicacion:

Los tres servicios estan activos y MySQL debe aparecer como `healthy`.

## 6. Aplicacion web

Direccion utilizada:

```text
http://localhost:8080
```

![Captura de la pagina de productos](capturas/practica1-web.png)

Explicacion:

Nginx recibe las peticiones HTTP y las envia a PHP. PHP lee la contraseña desde `/run/secrets/db_password`, se conecta a MySQL y muestra los productos almacenados.

## 7. Consulta a la base de datos

Comandos ejecutados:

```powershell
docker compose exec db_mysql mysql -u tienda_user -p
```

```sql
USE tienda_db;
SHOW TABLES;
SELECT * FROM productos;
EXIT;
```

![Captura de la consulta SQL](capturas/practica1-mysql.png)

Explicacion:

La consulta muestra los cinco productos creados por el archivo `mysql/init.sql`.

## 8. Detencion

Comando ejecutado:

```powershell
docker compose down
```

![Captura de docker compose down](capturas/practica1-down.png)

Explicacion:

Se detienen y eliminan los contenedores y la red creada por Compose. El volumen no se elimina.

## 9. Conclusion

La practica permite desplegar una aplicacion completa con tres contenedores. Los secretos se suministran mediante archivos Docker y los datos de MySQL se conservan en un volumen.
