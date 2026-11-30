# Practica 2 - Docker Compose con phpMyAdmin

**Alumno:** Aritz Lorenzo

**Asignatura:** Despliegue de aplicaciones web

**Fecha:** 30/11/2026

## 1. Objetivo

Desplegar una aplicacion PHP, una base de datos MySQL, un servidor Nginx y phpMyAdmin utilizando Docker Compose.

## 2. Verificacion de Docker

Comando ejecutado:

```powershell
docker version
docker compose version
```

![Captura de Docker instalado](capturas/practica2-docker.png)

Explicacion:

Estas comprobaciones confirman que Docker y Docker Compose estan disponibles.

## 3. Validacion del archivo Compose

Comando ejecutado:

```powershell
docker compose config
```

![Captura de docker compose config](capturas/practica2-config.png)

Explicacion:

Docker muestra los servicios, puertos, volumenes, redes y secretos definidos en `compose.yaml`.

## 4. Inicio de los contenedores

Comando ejecutado:

```powershell
docker compose up -d --build
```

![Captura de docker compose up](capturas/practica2-up.png)

Explicacion:

Compose crea e inicia los contenedores de MySQL, PHP, Nginx y phpMyAdmin.

## 5. Estado de los contenedores

Comando ejecutado:

```powershell
docker compose ps
```

![Captura de docker compose ps](capturas/practica2-ps.png)

Explicacion:

Deben aparecer los cuatro servicios activos. `db_mysql` debe tener el estado `healthy`.

## 6. Aplicacion web

Direccion utilizada:

```text
http://localhost:8080
```

![Captura de la pagina PHP](capturas/practica2-web.png)

Explicacion:

La pagina PHP obtiene los datos de MySQL y muestra la tabla de productos.

## 7. Acceso a phpMyAdmin

Direccion utilizada:

```text
http://localhost:8081
```

Datos utilizados:

```text
Servidor: db_mysql
Usuario: tienda_user
Contraseña: contenido de db_password.txt
```

![Captura de acceso a phpMyAdmin](capturas/practica2-login.png)

Explicacion:

`PMA_HOST` indica el contenedor MySQL y `PMA_PORT` indica el puerto interno `3306`.

## 8. Consulta a la base de datos

Dentro de phpMyAdmin se selecciona `tienda_db`, despues `productos` y finalmente **Examinar**.

Tambien se puede ejecutar:

```sql
SELECT * FROM tienda_db.productos;
```

![Captura de la tabla productos](capturas/practica2-productos.png)

![Captura de la consulta SQL](capturas/practica2-consulta.png)

Explicacion:

Las capturas muestran la base `tienda_db`, la tabla `productos` y sus registros.

## 9. Detencion

Comando ejecutado:

```powershell
docker compose down
```

![Captura de docker compose down](capturas/practica2-down.png)

Explicacion:

Se detienen los contenedores y se elimina la red. El volumen `datos_mysql` conserva los datos hasta que se elimina con `docker compose down -v`.

## 10. Conclusion

La practica 2 anade phpMyAdmin al entorno de la practica 1. Esto permite administrar visualmente MySQL y comprobar que PHP puede consultar los datos de la tabla `productos`.
