# ELEGANZA - Tienda de Ropa Moderna

Una elegante tienda de ropa en línea construida con React y Vite, diseñada para ofrecer una experiencia de compra moderna y profesional.

## 🎯 Características

- **Diseño Moderno**: Interfaz limpia y profesional optimizada para la experiencia del usuario
- **Catálogo de Productos**: Visualización elegante de productos con filtros por categoría
- **Carrito de Compras**: Funcionalidad completa de carrito con gestión de cantidades
- **Diseño Responsivo**: Adaptado para dispositivos móviles, tablets y desktop
- **Navegación Intuitiva**: Header con navegación clara y búsqueda
- **Footer Completo**: Enlaces útiles, redes sociales y newsletter

## 🚀 Tecnologías Utilizadas

- **React 18** - Framework de UI
- **Vite** - Build tool rápido y moderno
- **CSS Moderno** - Estilos personalizados con animaciones
- **JavaScript ES6+** - Funcionalidades modernas

## 🛠️ Instalación

1. Clona el repositorio:
\`\`\`bash
git clone [url-del-repositorio]
cd ropa
\`\`\`

2. Instala las dependencias:
\`\`\`bash
npm install
\`\`\`

3. Inicia el servidor de desarrollo:
\`\`\`bash
npm run dev
\`\`\`

4. Abre tu navegador en `http://localhost:5173`

## 📦 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 🏗️ Estructura del Proyecto

\`\`\`
src/
├── components/
│   ├── Header.jsx           # Navegación principal
│   ├── Header.css
│   ├── ProductCatalog.jsx   # Catálogo de productos
│   ├── ProductCatalog.css
│   ├── ProductCard.jsx      # Tarjeta individual de producto
│   ├── ProductCard.css
│   ├── ShoppingCart.jsx     # Carrito de compras
│   ├── ShoppingCart.css
│   ├── Footer.jsx           # Pie de página
│   └── Footer.css
├── App.jsx                  # Componente principal
├── App.css
├── index.css               # Estilos globales
└── main.jsx               # Punto de entrada
\`\`\`

## 🎨 Características de Diseño

### Paleta de Colores
- **Principal**: #2c2c2c (gris oscuro elegante)
- **Secundario**: #666 (gris medio)
- **Acentos**: #ff6b6b (rojo suave para acciones)
- **Fondo**: #fff (blanco limpio)

### Tipografía
- **Sistema**: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'
- **Pesos**: 300 (light), 500 (medium), 600 (semibold), 700 (bold)

### Componentes Principales

#### Header
- Logo elegante "ELEGANZA"
- Navegación horizontal
- Iconos de búsqueda, cuenta y carrito
- Contador de productos en carrito

#### Catálogo de Productos
- Grid responsivo de productos
- Filtros por categoría (Todo, Mujer, Hombre, Accesorios)
- Hover effects elegantes
- Botones de acción claros

#### Carrito de Compras
- Sidebar deslizante
- Gestión de cantidades
- Cálculo de totales
- Botón de checkout

#### Footer
- Información de la empresa
- Enlaces útiles organizados
- Suscripción a newsletter
- Íconos de redes sociales

## 🛍️ Productos Mock

El catálogo incluye productos de ejemplo:
- Blazer Elegante
- Vestido Negro Clásico
- Camisa Blanca Premium
- Pantalón Chino
- Abrigo de Lana
- Zapatos Oxford
- Bolso de Cuero
- Suéter Cashmere

## 📱 Responsividad

- **Desktop**: Layout completo con navegación horizontal
- **Tablet**: Grid adaptado y espaciado optimizado
- **Mobile**: Navegación simplificada, carrito de ancho completo

## 🚀 Próximas Funcionalidades

- [ ] Integración con API de productos
- [ ] Sistema de autenticación
- [ ] Proceso de checkout completo
- [ ] Filtros avanzados (precio, talla, color)
- [ ] Wishlist/Lista de deseos
- [ ] Reviews y calificaciones
- [ ] Zoom de imágenes de productos

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu funcionalidad (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Equipo

Desarrollado con ❤️ para crear la mejor experiencia de compra online de moda moderna.

---

**ELEGANZA** - Modern Fashion Store © 2025+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
