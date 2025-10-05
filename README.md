# Productos Tecnológicos M&J - React + Vite + Tailwind

Este proyecto ha sido migrado exitosamente de HTML estático a React con Vite y Tailwind CSS.

## 🚀 Tecnologías Utilizadas

- **React 18** - Biblioteca de JavaScript para interfaces de usuario
- **Vite** - Herramienta de construcción rápida para desarrollo web
- **Tailwind CSS** - Framework CSS utilitario
- **JavaScript ES6+** - Funcionalidades modernas de JavaScript

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes de React
│   ├── Header.jsx      # Navegación y logo
│   ├── Hero.jsx        # Sección principal
│   ├── About.jsx       # Acerca de nosotros
│   ├── Services.jsx    # Servicios/productos
│   ├── Contact.jsx     # Información de contacto
│   ├── Footer.jsx      # Pie de página
│   ├── LoginModal.jsx  # Modal de inicio de sesión
│   └── ColorPicker.jsx # Selector de colores
├── App.jsx             # Componente principal
├── main.jsx            # Punto de entrada
├── index.css           # Estilos globales y Tailwind
└── App.css             # Estilos del componente App

public/
└── assets/             # Imágenes y recursos estáticos
    ├── imagen-sistema.png
    ├── logo.jpg
    ├── producto1.png
    ├── producto2.jpg
    └── producto3.jpg
```

## 🛠️ Instalación y Uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación
1. Clona o descarga el proyecto
2. Instala las dependencias:
   ```bash
   npm install
   ```

### Desarrollo
Para ejecutar el proyecto en modo desarrollo:
```bash
npm run dev
```

El proyecto estará disponible en: `http://localhost:5173`

### Construcción
Para crear una versión de producción:
```bash
npm run build
```

### Vista previa de producción
Para ver la versión de producción localmente:
```bash
npm run preview
```

## ✨ Características Migradas

- ✅ **Header con navegación** - Logo, menú y botones de acción
- ✅ **Sección Hero** - Mensaje principal y llamada a la acción
- ✅ **Acerca de Nosotros** - Información de la empresa
- ✅ **Servicios/Productos** - Grid de productos tecnológicos
- ✅ **Contacto** - Enlaces de WhatsApp y formulario
- ✅ **Footer** - Información de copyright
- ✅ **Modal de Login** - Formulario de autenticación
- ✅ **Selector de Colores** - Herramienta de personalización
- ✅ **Diseño Responsivo** - Adaptable a diferentes dispositivos
- ✅ **Animaciones** - Transiciones y efectos hover
- ✅ **Gradientes y Fondos** - Estilos visuales avanzados

## 🔧 Personalización

### Colores
El proyecto utiliza Tailwind CSS con una paleta personalizada de colores:
- **Naranja**: `orange-400`, `orange-500`, `orange-600`
- **Gris**: `gray-300`, `gray-400`, `gray-500`, `gray-700`, `gray-800`
- **Verde**: `green-500`, `green-600`
- **Azul**: `sky-950`

### Componentes
Cada sección está modularizada en componentes React independientes, facilitando:
- Mantenimiento del código
- Reutilización de componentes
- Testing individual
- Modificaciones específicas

## 📱 Responsividad

El proyecto está optimizado para:
- **Móviles**: Diseño de una columna
- **Tablets**: Diseño adaptativo
- **Desktop**: Diseño completo con múltiples columnas

## 🚀 Próximos Pasos Recomendados

1. **Estado Global**: Implementar Context API o Redux para manejo de estado
2. **Routing**: Agregar React Router para navegación entre páginas
3. **Formularios**: Implementar React Hook Form para mejor manejo de formularios
4. **Testing**: Agregar Jest y React Testing Library
5. **API**: Conectar con backend para funcionalidades dinámicas
6. **PWA**: Convertir en Progressive Web App

## 📄 Licencia

© 2025 Productos Tecnológicos M&J. Todos los derechos reservados.

---

**Nota**: Esta migración mantiene toda la funcionalidad original del proyecto estático, pero ahora con las ventajas de React, Vite y Tailwind CSS.
