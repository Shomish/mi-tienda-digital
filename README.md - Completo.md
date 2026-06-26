# 🏪 Mi Negocio Digital

> Prototipo web funcional para la digitalización de micro-negocios locales de la Región Cusco.  
> Proyecto académico — Universidad Continental · PA3 · 2026

---

## 📋 Descripción

**Mi Negocio Digital** es una aplicación web responsive que permite a comerciantes de micro-negocios:

- 📊 Ver indicadores del día en un **dashboard** visual
- 💳 **Registrar ventas** con cálculo automático del total
- 📱 Generar un **código QR** para cobrar con Yape, Plin y otras billeteras
- 📈 Consultar **reportes** con gráficos de ventas
- 💬 Contactar clientes por **WhatsApp Business**

---

## 🗂️ Estructura del proyecto

```
mi-negocio-digital/
├── index.html        → Dashboard principal
├── ventas.html       → Registro de ventas
├── reportes.html     → Reportes y gráficos
├── qr.html           → Cobro con QR
├── css/
│   └── estilos.css   → Estilos globales compartidos
├── js/
│   └── app.js        → Lógica central (LocalStorage + utilidades)
├── img/
│   └── logo.png      → Logo del negocio (opcional)
└── README.md
```

---

## 🚀 Cómo ejecutar

### Opción 1 — Abrir directamente (más fácil)
1. Descarga o clona el proyecto
2. Abre `index.html` con tu navegador (doble clic)
3. ¡Listo! No necesita servidor ni instalación

### Opción 2 — Con Live Server (recomendado)
1. Instala [Visual Studio Code](https://code.visualstudio.com/)
2. Instala la extensión **Live Server**
3. Abre la carpeta del proyecto en VS Code
4. Clic derecho en `index.html` → **"Open with Live Server"**

### Opción 3 — Con Python
```bash
cd mi-negocio-digital
python -m http.server 8080
# Abre: http://localhost:8080
```

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| HTML5 | — | Estructura de pantallas |
| CSS3 | — | Estilos personalizados |
| Bootstrap | 5.3.2 | Layout responsive y componentes |
| JavaScript | ES6+ | Lógica del sistema |
| LocalStorage | — | Almacenamiento local de ventas |
| Chart.js | 4.4.0 | Gráficos de reportes |
| SweetAlert2 | 11 | Alertas y confirmaciones |
| QRCode.js | 1.5.3 | Generación dinámica de QR |
| Bootstrap Icons | 1.11.3 | Iconografía |
| Google Fonts (Poppins) | — | Tipografía |

---

## 📱 Pantallas del sistema

| Pantalla | Archivo | Descripción |
|---|---|---|
| Dashboard | `index.html` | Indicadores del día + acciones rápidas |
| Registro de venta | `ventas.html` | Formulario + historial del día |
| Cobrar con QR | `qr.html` | Generador de QR dinámico por número |
| Reportes | `reportes.html` | Tabla + gráficos + filtro por fecha |

---

## 💾 Modelo de datos

Cada venta se guarda en `localStorage` con la siguiente estructura:

```json
{
  "id": 1719340800000,
  "fecha": "2026-06-25T17:00:00.000Z",
  "producto": "Gaseosa 500ml",
  "cantidad": 2,
  "precio": 2.50,
  "total": 5.00,
  "metodoPago": "Yape",
  "cliente": "María"
}
```

---

## ⚙️ Funciones principales (`app.js`)

| Función | Descripción |
|---|---|
| `guardarVenta(venta)` | Guarda una venta en LocalStorage |
| `obtenerVentas()` | Retorna todas las ventas guardadas |
| `eliminarVenta(id)` | Elimina una venta por su ID |
| `limpiarVentas()` | Elimina todas las ventas |
| `calcularTotales()` | Calcula totales del día actual |
| `actualizarDashboard()` | Actualiza los indicadores del dashboard |
| `abrirWhatsApp(numero)` | Abre WhatsApp con mensaje predefinido |
| `exportarCSV()` | Exporta ventas a archivo CSV |

---

## 🔮 Mejoras futuras sugeridas

### 🔥 Corto plazo
- [ ] Módulo de inventario básico
- [ ] Exportación a Excel (.xlsx)
- [ ] Modo oscuro
- [ ] Impresión de comprobante simple

### ☁️ Mediano plazo (con backend)
- [ ] Autenticación con Firebase Auth
- [ ] Base de datos en la nube con Firestore
- [ ] Sincronización entre dispositivos
- [ ] Notificaciones push de ventas

### 🚀 Largo plazo
- [ ] App móvil con PWA (Progressive Web App)
- [ ] Integración real con API de Yape/Plin
- [ ] Panel multiusuario para varios negocios
- [ ] Reportes exportables en PDF
- [ ] Gestión de clientes frecuentes

---

## 👨‍💻 Autor

**Steven Junior Huillca Cusi**  
Universidad Continental — Cusco, Perú  
Laboratorio de Liderazgo e Innovación Avanzada  
Fecha: 25/06/2026

---

## 📄 Licencia

Proyecto académico de uso educativo.  
© 2026 Mi Negocio Digital — Universidad Continental