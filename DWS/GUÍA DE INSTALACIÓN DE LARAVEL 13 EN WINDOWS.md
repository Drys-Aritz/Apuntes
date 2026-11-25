# GUÍA DE INSTALACIÓN DE LARAVEL 13 EN WINDOWS

**Apuntes paso a paso — Instalación desde cero**

**Entorno:** Windows + PowerShell + PHP + Composer + Node.js + SQLite

**Carpeta de trabajo:** `C:\laragon\www`

**Proyecto:** `C:\laragon\www\lehen-laravel`

---

## 1. OBJETIVO

Instalar Laravel 13 desde cero en Windows, comprobar las herramientas necesarias, configurar SQLite, instalar las dependencias y ejecutar el proyecto en el navegador.

## 2. COMPROBAR PHP

Abrir PowerShell y situarse en la carpeta de trabajo:

```powershell
cd C:\laragon\www
```

Comprobar la versión:

```powershell
php -v
```

Comprobar las instalaciones disponibles:

```powershell
where.exe php
```

Comprobar qué ejecutable utiliza PowerShell:

```powershell
Get-Command php
```

Comprobar el archivo de configuración:

```powershell
php --ini
```

**Resultado de nuestra instalación:**

- PHP 8.5.13.
- PHP instalado mediante WinGet.
- Archivo de configuración: `php.ini` de WinGet.

La ruta del ejecutable utilizado es:

```text
C:\Users\a.lorenzoroman\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.5_Microsoft.Winget.Source_8wekyb3d8bbwe\php.exe
```

## 3. COMPROBAR COMPOSER

Comprobar la versión:

```powershell
composer --version
```

Realizar un diagnóstico:

```powershell
composer diagnose
```

**Resultado:** Composer 2.11.3.

Composer es el gestor de dependencias de PHP y permite instalar los paquetes necesarios para Laravel.

## 4. COMPROBAR NODE.JS Y NPM

Comprobar Node.js:

```powershell
node -v
```

Comprobar npm:

```powershell
npm -v
```

**Resultados:**

- Node.js: 26.13.1.
- npm: 12.2.2.

Node.js y npm permiten gestionar las dependencias del frontend y utilizar Vite para compilar CSS y JavaScript.

## 5. COMPROBAR LARAVEL INSTALLER

Ejecutar:

```powershell
laravel --version
```

Resultado:

```text
Laravel Installer 5.33.0
```

Si no está instalado:

```powershell
composer global require laravel/installer
```

## 6. CONFIGURAR LAS EXTENSIONES DE PHP

### 6.1. Comprobar las extensiones instaladas

Ejecutar:

```powershell
php -m
```

Comprobar que están habilitadas las extensiones principales:

```text
ctype
curl
dom
fileinfo
filter
hash
iconv
json
mbstring
openssl
pcre
PDO
session
tokenizer
xml
```

Para utilizar SQLite también necesitamos:

```text
pdo_sqlite
sqlite3
```

### 6.2. Localizar y abrir php.ini

Ejecutar:

```powershell
php --ini
```

En nuestra instalación, el archivo activo es:

```text
C:\Users\a.lorenzoroman\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.5_Microsoft.Winget.Source_8wekyb3d8bbwe\php.ini
```

Abrirlo con el Bloc de notas:

```powershell
notepad "C:\Users\a.lorenzoroman\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.5_Microsoft.Winget.Source_8wekyb3d8bbwe\php.ini"
```

### 6.3. Activar SQLite

Buscar estas dos líneas:

```ini
;extension=pdo_sqlite
;extension=sqlite3
```

Eliminar el punto y coma inicial:

```ini
extension=pdo_sqlite
extension=sqlite3
```

Guardar con `Ctrl + S` y cerrar el Bloc de notas.

### 6.4. Comprobar los archivos DLL

La carpeta de extensiones de PHP es:

```text
C:\Users\a.lorenzoroman\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.5_Microsoft.Winget.Source_8wekyb3d8bbwe\ext
```

Comprobar que existen los archivos:

```powershell
$ext = "C:\Users\a.lorenzoroman\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.5_Microsoft.Winget.Source_8wekyb3d8bbwe\ext"
Get-ChildItem $ext -Filter "*sqlite*.dll"
```

Deben aparecer:

```text
php_pdo_sqlite.dll
php_sqlite3.dll
```

### 6.5. Verificar que SQLite está activado

Ejecutar:

```powershell
php -m
```

Comprobar que aparecen:

```text
pdo_sqlite
sqlite3
```

## 7. COMPROBAR QUE EL ENTORNO ESTÁ PREPARADO

Ejecutar el diagnóstico de Composer:

```powershell
composer diagnose
```

Comprobar que Composer funciona correctamente y que tiene conexión con Packagist y GitHub.

En nuestra instalación, las comprobaciones importantes fueron correctas. Apareció un aviso sobre la ausencia de `unzip` y 7-Zip, pero no impidió continuar porque PHP tenía habilitada la extensión `zip`.

## 8. CREAR EL PROYECTO LARAVEL 13

Situarse en la carpeta de trabajo:

```powershell
cd C:\laragon\www
```

Comprobar que la carpeta del proyecto no existe:

```powershell
Test-Path "C:\laragon\www\lehen-laravel"
```

Si devuelve `False`, crear el proyecto:

```powershell
laravel new lehen-laravel
```

Durante la instalación, seleccionar:

- Laravel 13.
- Sin Starter Kit.
- SQLite como base de datos.
- Configuración básica para comenzar.

Si aparece la pregunta de Laravel Boost sobre `guidelines`, `skills` y `mcp`, no es necesario configurar esas funciones para una instalación básica.

Esperar a que termine completamente la instalación.

## 9. ENTRAR EN EL PROYECTO Y COMPROBAR LARAVEL

Ejecutar:

```powershell
cd C:\laragon\www\lehen-laravel
```

Comprobar la versión:

```powershell
php artisan --version
```

Resultado esperado:

```text
Laravel Framework 13.44.1
```

## 10. COMPROBAR LOS REQUISITOS DE PHP

Ejecutar:

```powershell
composer check-platform-reqs
```

Este comando comprueba que PHP y sus extensiones cumplen los requisitos de los paquetes instalados.

Los requisitos deben aparecer como `success`.

En nuestra instalación, todos los requisitos fueron correctos.

## 11. COMPROBAR LA BASE DE DATOS Y LAS MIGRACIONES

Ejecutar:

```powershell
php artisan migrate:status
```

Este comando muestra las migraciones y su estado.

En nuestra instalación aparecieron:

```text
0001_01_01_000000_create_users_table
0001_01_01_000001_create_cache_table
0001_01_01_000002_create_jobs_table
```

Las tres aparecieron con estado `Ran`.

Esto significa que las migraciones ya están ejecutadas.

Si aparecen migraciones pendientes y la configuración de la base de datos es correcta, ejecutar:

```powershell
php artisan migrate
```

**Importante:** no ejecutar migraciones a ciegas. Comprobar antes la base de datos y el entorno.

## 12. INSTALAR LAS DEPENDENCIAS DEL FRONTEND

Desde la carpeta del proyecto, ejecutar:

```powershell
npm install
```

Este comando instala los paquetes definidos en `package.json`.

Comprobar las vulnerabilidades:

```powershell
npm audit
```

En nuestra instalación aparecieron cero vulnerabilidades.

## 13. COMPILAR EL FRONTEND CON VITE

Ejecutar:

```powershell
npm run build
```

Resultado esperado:

```text
✓ built
```

Los recursos compilados se guardan en:

```text
public/build
```

Si aparece un aviso sobre `fontaine`, no significa necesariamente que la compilación haya fallado. En nuestra instalación Vite terminó correctamente.

## 14. ARRANCAR EL SERVIDOR LARAVEL

Comprobar que estamos en la carpeta del proyecto:

```powershell
cd C:\laragon\www\lehen-laravel
```

Iniciar el servidor:

```powershell
php artisan serve
```

Resultado esperado:

```text
INFO Server running on [http://127.0.0.1:8000].
```

### 14.1. Abrir Laravel en el navegador

Abrir Chrome, Edge o el navegador habitual y acceder a:

```text
http://127.0.0.1:8000
```

Debe aparecer la página de bienvenida de Laravel.

**Importante:** mantener abierta la ventana de PowerShell mientras se utiliza la aplicación.

Para detener el servidor, pulsar:

```text
Ctrl + C
```

### 14.2. Si el puerto 8000 está ocupado

Iniciar Laravel con otro puerto:

```powershell
php artisan serve --port=8001
```

Abrir:

```text
http://127.0.0.1:8001
```

---

## 15. RESUMEN DE LOS COMANDOS EN ORDEN

Esta es la lista rápida para repetir la instalación. Ejecutar los comandos uno por uno y realizar la configuración manual de SQLite en el apartado 6.

### A. Comprobación del entorno

```powershell
cd C:\laragon\www
php -v
where.exe php
Get-Command php
php --ini
composer --version
composer diagnose
node -v
npm -v
laravel --version
php -m
```

### B. Configuración de SQLite

Abrir el archivo `php.ini`, activar las dos extensiones, guardar y comprobar:

```powershell
php -m
```

### C. Creación del proyecto

```powershell
cd C:\laragon\www
Test-Path "C:\laragon\www\lehen-laravel"
laravel new lehen-laravel
```

### D. Comprobación del proyecto

```powershell
cd C:\laragon\www\lehen-laravel
php artisan --version
composer check-platform-reqs
php artisan migrate:status
```

### E. Instalación y compilación del frontend

```powershell
npm install
npm audit
npm run build
```

### F. Inicio del servidor

```powershell
php artisan serve
```

Abrir en el navegador:

```text
http://127.0.0.1:8000
```

---

## 16. ERRORES HABITUALES Y SOLUCIONES

| Error | Posible solución |
|---|---|
| `php is not recognized` | Revisar el PATH de PHP. |
| `laravel is not recognized` | Instalar Laravel Installer y revisar el PATH de Composer global. |
| `could not find driver` | Activar `pdo_sqlite` o el driver correspondiente. |
| `Vite manifest not found` | Ejecutar `npm install` y `npm run build`. |
| `artisan file not found` | Entrar en la carpeta raíz del proyecto. |
| Puerto 8000 ocupado | Utilizar `php artisan serve --port=8001`. |
| `npm.ps1 cannot be loaded` | Probar `npm.cmd` en PowerShell. |
| Error de conexión con SQLite | Revisar `.env`, `DB_CONNECTION` y el archivo de base de datos. |

---

## 17. RESULTADO FINAL DE NUESTRA INSTALACIÓN

| Elemento | Versión o estado |
|---|---|
| PHP | 8.5.13 |
| Composer | 2.11.3 |
| Node.js | 26.13.1 |
| npm | 12.2.2 |
| Laravel Installer | 5.33.0 |
| Laravel Framework | 13.44.1 |
| SQLite | Activado |
| Migraciones | Ejecutadas |
| Dependencias PHP | Correctas |
| Dependencias npm | Instaladas |
| Vite | Compilación correcta |
| Servidor Laravel | Funcionando |

**Ruta del proyecto:**

```text
C:\laragon\www\lehen-laravel
```

**Dirección local:**

```text
http://127.0.0.1:8000
```

---

## 18. CONCLUSIÓN

Hemos instalado Laravel 13 desde cero en Windows utilizando PowerShell.

Durante el proceso hemos aprendido a:

1. Comprobar las instalaciones de PHP, Composer, Node.js y npm.
2. Identificar qué versión de PHP está utilizando Windows.
3. Localizar y modificar el archivo `php.ini`.
4. Activar las extensiones necesarias para SQLite.
5. Crear un proyecto Laravel 13.
6. Comprobar las dependencias con Composer.
7. Revisar las migraciones de la base de datos.
8. Instalar los paquetes del frontend.
9. Compilar los recursos con Vite.
10. Iniciar Laravel y visualizarlo en el navegador.

**Esta guía queda como referencia para repetir la instalación de Laravel 13 desde cero en Windows.**

**Nota:** si ya existe la carpeta `lehen-laravel`, no volver a ejecutar `laravel new lehen-laravel` sobre ella. Para repetir una instalación limpia, utilizar una carpeta nueva o respaldar y retirar previamente el proyecto existente.