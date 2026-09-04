# alpha-inventory-flask

Sistema web de gestión de inventario desarrollado con Flask y MySQL: administra artículos, suplidores, clientes y marcas, y controla las compras y ventas con sus movimientos, todo bajo cuentas de usuario independientes.

## Características

- Cuentas de usuario: registro, inicio y cierre de sesión, perfil con edición, cambio y recuperación de contraseña por correo (SMTP) y eliminación de cuenta.
- Artículos con código, descripción, talla, marca, referencia, ubicación, costo, precio, ITBIS, cantidad, unidad de medida y margen de beneficio.
- Registro, listado y edición de suplidores, clientes y marcas.
- Compras y ventas asociadas a encargados de compras y de ventas.
- Movimientos diarios de compras y de ventas con el costo total y filtros por rango de código de artículo.
- Consulta de movimientos por artículo, tanto en compras como en ventas.
- Separación entre vistas públicas del sitio y vistas de gestión del panel administrativo.
- Manejo de errores y mensajes de confirmación (flash) en la interfaz.

## Tecnologías

- Python 3 con Flask (Jinja2, sesiones y mensajes flash).
- MySQL mediante la extensión Flask-MySQL (`flaskext.mysql`).
- Flask-Mail para el envío de correos (recuperación de contraseña).
- HTML5, CSS3 y JavaScript en las plantillas.

## Instalación y uso

1. Clona el repositorio y crea un entorno virtual:

   ```bash
   python -m venv venv
   source venv/bin/activate   # Windows: .\venv\Scripts\activate
   ```

2. Instala las dependencias usadas por la aplicación:

   ```bash
   pip install flask flask-mysql flask-mail
   ```

3. Crea la base de datos en MySQL (por ejemplo `alphainventory`) e importa el esquema:

   ```bash
   mysql -u root -p alphainventory < alphainventory.sql
   ```

4. Configura en `app.py` los datos de conexión a MySQL y, si se usa la recuperación de contraseña por correo, los datos SMTP (`MAIL_USERNAME` y `MAIL_PASSWORD`).

5. Inicia la aplicación:

   ```bash
   python app.py
   ```

   Y abre `http://127.0.0.1:5000` en el navegador.

## Estructura del proyecto

```
alpha-inventory-flask/
├── app.py                 # rutas y lógica de negocio (Flask)
├── alphainventory.sql     # esquema de la base de datos (MySQL)
├── templates/
│   ├── sitio/             # vistas públicas y de consulta
│   └── admin/             # vistas de gestión administrativa
├── static/                # css, javascript e imagenes
├── manual-de-uso.pdf      # manual del usuario
└── alpha-inventory.pdf    # documentación del sistema
```

## Licencia
Este proyecto está bajo la licencia **MIT**.  
Consulta el archivo [LICENSE](LICENSE) para más detalles.
