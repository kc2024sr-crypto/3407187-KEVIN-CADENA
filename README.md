📦 Proyecto Semana 02: Gestor de Tienda Orgánica

🎯 ÚNICO ENTREGABLE: Proyecto obligatorio de la semana.

🏛️ Dominio Asignado

Dominio: 🌿 Tienda de Productos Orgánicos y Naturales

La aplicación permite gestionar el inventario de una tienda ecológica, administrando productos saludables y naturales.

🎯 Objetivos del Proyecto

Desarrollar una aplicación web en JavaScript (ES2023) aplicando:

Spread & Rest operators

Métodos de arrays (map, filter, reduce, find)

Manipulación del DOM

LocalStorage

Inmutabilidad

📋 Descripción

Aplicación web para gestionar productos orgánicos con:

Funcionalidades Principales

Crear productos

Editar productos

Eliminar productos

Marcar como Disponible / Agotado

Filtrar por categoría y nivel de demanda

Buscar por nombre o descripción

Mostrar estadísticas del inventario

Guardar datos en LocalStorage

🏗️ Estructura del Proyecto
3-proyecto/
├── README.md
├── starter/
│   ├── index.html
│   ├── styles.css
│   └── script.js
📝 Modelo de Datos
{
  id: Date.now(),
  name: "Miel Orgánica",
  description: "100% natural",
  active: true,              // Disponible / Agotado
  priority: "high",          // Demanda: low | medium | high
  category: "aceites",       // Categoría del producto
  price: 18000,
  createdAt: new Date().toISOString(),
  updatedAt: null
}
🔧 Funciones Principales
Estado y Persistencia

loadItems()

saveItems(items)

getInitialState()

CRUD

createItem()

updateItem()

deleteItem()

toggleItemActive()

Filtros

filterByStatus()

filterByCategory()

filterByPriority()

searchItems()

applyFilters()

Estadísticas

getStats()

getItemsByCategory()

🎨 Interfaz de Usuario

La aplicación contiene:

Header con estadísticas rápidas

Formulario para crear y editar productos

Filtros por estado, categoría y demanda

Lista de productos con acciones

Sección de estadísticas

✅ Criterios de Evaluación

CRUD funcional

Filtros y búsqueda funcionando

Uso correcto de map, filter, reduce

Inmutabilidad aplicada

Persistencia con LocalStorage

Interfaz coherente con tienda orgánica

📋 Entregables

Código funcional adaptado al dominio

README personalizado

Capturas de pantalla

Uso exclusivo de ES2023

Proyecto Week-02 - JavaScript Moderno Bootcamp
Kevin Cadena 🌿