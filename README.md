# Trabajitos 🔧

**Plataforma digital de servicios del hogar — MVP universitario**

> "Conectamos confianza con soluciones."

---

## 🚀 Despliegue en GitHub Pages

### Paso 1 — Sube el proyecto a GitHub

```bash
git init
git add .
git commit -m "feat: Trabajitos MVP inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/trabajitos.git
git push -u origin main
```

### Paso 2 — Activa GitHub Pages

1. Ve a **Settings → Pages**
2. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`
3. Haz clic en **Save**
4. En unos segundos tendrás tu URL: `https://TU_USUARIO.github.io/trabajitos/`

### Paso 3 — Instala la app como PWA

1. Abre la URL en Chrome (Android) o Safari (iOS)
2. En Android: aparece el banner "Agregar a pantalla de inicio"
3. En iOS: toca el botón Compartir → "Agregar a pantalla de inicio"

---

## 📁 Estructura del proyecto

```
trabajitos/
├── index.html          ← Página principal (SPA)
├── manifest.json       ← Configuración PWA
├── service-worker.js   ← Cache y soporte offline
├── css/
│   └── styles.css      ← Estilos completos
├── js/
│   └── app.js          ← Lógica de la aplicación
├── data/
│   ├── categories.js   ← 6 categorías de servicios
│   └── workers.js      ← 36 trabajadores simulados
├── icons/              ← Íconos PWA (72–512 px)
└── screenshots/        ← Screenshot para el manifest
```

---

## ✅ Funcionalidades del MVP

| Pantalla              | Estado |
|-----------------------|--------|
| Home / Landing        | ✅     |
| Dashboard categorías  | ✅     |
| Listado trabajadores  | ✅     |
| Perfil trabajador     | ✅     |
| Chat interno simulado | ✅     |
| Flujo de contratación | ✅     |
| Sistema de calificación | ✅   |
| Reporte / Soporte     | ✅     |
| Instalación PWA       | ✅     |
| Modo offline (cache)  | ✅     |
| Responsive móvil      | ✅     |

---

## 🛠 Tecnologías

- **HTML5** · **CSS3** · **JavaScript ES6+**
- **PWA** (manifest + service worker)
- **Google Fonts** (Poppins)
- **Random User API** (fotos de perfil)
- **WhatsApp API** (enlace de contacto)

---

## 📱 Compatible con GitHub Pages

Este proyecto es 100% estático. No requiere servidor, base de datos ni build step.

---

*Desarrollado como MVP universitario — Feria de emprendimiento 2025*
