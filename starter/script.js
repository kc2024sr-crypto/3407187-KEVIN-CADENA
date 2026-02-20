/**
 * ============================================
 * PROYECTO SEMANA 02 - TIENDA DE PRODUCTOS ORGÁNICOS Y NATURALES
 * Gestión de Catálogo de Productos
 * ============================================
 *
 * INSTRUCCIONES:
 * 1. Lee el README.md del proyecto para entender los requisitos
 * 2. Implementa todas las funcionalidades CRUD
 * 3. Usa SOLO características ES2023:
 *    - Spread operator (...) para copiar arrays/objetos
 *    - Rest parameters (...args) en funciones
 *    - Default parameters
 *    - Array methods: map, filter, reduce, find
 *    - Object enhancements (shorthand, computed properties)
 * 4. NUNCA mutes el estado directamente - usa inmutabilidad
 * 5. Los comentarios deben estar en español
 * 6. La nomenclatura técnica (variables, funciones) en inglés
 *
 * CARACTERÍSTICAS:
 * ✓ Agregar, editar y eliminar productos
 * ✓ Filtrar por estado, categoría y demanda
 * ✓ Búsqueda en tiempo real
 * ✓ Estadísticas del catálogo
 * ✓ Persistencia con localStorage
 *
 * ============================================
 */

// ============================================
// ESTADO GLOBAL
// ============================================

// Array que almacena todos los productos de la tienda
let items = [];

// ID del elemento que se está editando (null si es nuevo)
let editingItemId = null;

// ============================================
// TODO 1: DEFINIR CATEGORÍAS DE TU DOMINIO
// ============================================
// Define las categorías específicas de tu dominio.
// Cada categoría debe tener un emoji representativo.
//
// EJEMPLO (Planetario - NO es un dominio asignable):
// const CATEGORIES = {
//   planet: { name: 'Planeta', emoji: '🪐' },
//   star: { name: 'Estrella', emoji: '⭐' },
//   asteroid: { name: 'Asteroide', emoji: '☄️' },
//   comet: { name: 'Cometa', emoji: '💫' },
//   moon: { name: 'Luna', emoji: '🌙' }
// };

const CATEGORIES = {
  // Categorías de tienda de productos orgánicos y naturales
  frutas:     { name: 'Frutas y Verduras',  emoji: '🍎' },
  graneles:   { name: 'Graneles y Semillas', emoji: '🌾' },
  lacteos:    { name: 'Lácteos y Huevos',   emoji: '🥛' },
  infusiones: { name: 'Infusiones y Tés',   emoji: '🍵' },
  aceites:    { name: 'Aceites y Endulzantes', emoji: '🫙' },
  cosmetica:  { name: 'Cosmética Natural',   emoji: '🌸' },
  other:      { name: 'Otro',                emoji: '🌱' },
};

// Prioridades adaptadas a tienda: indican el nivel de demanda
const PRIORITIES = {
  high:   { name: 'Alta demanda',  color: '#ef4444' },
  medium: { name: 'Demanda media', color: '#f59e0b' },
  low:    { name: 'Baja demanda',  color: '#22c55e' },
};

// ============================================
// TODO 2: PERSISTENCIA (LocalStorage)
// ============================================

/**
 * Carga los productos desde LocalStorage
 * Implementa la carga desde localStorage:
 * 1. Obtén el valor de localStorage con la key de la tienda
 * 2. Si existe, usa JSON.parse() para convertirlo a array
 * 3. Si no existe, retorna array vacío []
 * 4. Usa el operador ?? para el valor por defecto
 *
 * EJEMPLO:
 * const stored = localStorage.getItem('tiendaverde');
 * return stored ? JSON.parse(stored) : [];
 * O más moderno:
 * return JSON.parse(localStorage.getItem('tiendaverde') ?? '[]');
 */
const loadItems = () => {
  return JSON.parse(localStorage.getItem('tiendaverde') ?? '[]');
};

/**
 * Guarda los productos en LocalStorage
 * Implementa el guardado en localStorage:
 * 1. Convierte el array a string con JSON.stringify()
 * 2. Guarda en localStorage usando setItem()
 * Usa la misma key 'tiendaverde' para consistencia
 *
 * EJEMPLO:
 * localStorage.setItem('tiendaverde', JSON.stringify(itemsToSave));
 */
const saveItems = itemsToSave => {
  localStorage.setItem('tiendaverde', JSON.stringify(itemsToSave));
};

// ============================================
// TODO 3: CRUD - CREAR ELEMENTO
// ============================================

/**
 * Crea un nuevo elemento con los datos proporcionados
 * @param {Object} itemData - Datos del nuevo elemento
 * @returns {Array} Nuevo array de elementos (sin mutar el original)
 */
const createItem = (itemData = {}) => {
  const newItem = {
    id: Date.now(),
    name: itemData.name ?? '',
    description: itemData.description ?? '',
    category: itemData.category ?? 'other',
    priority: itemData.priority ?? 'medium',
    price: itemData.price ?? 0,
    active: true,
    createdAt: new Date().toISOString(),
    updatedAt: null,
    ...itemData
  };
  const newItems = [...items, newItem];
  saveItems(newItems);
  return newItems;
};

// ============================================
// TODO 4: CRUD - ACTUALIZAR ELEMENTO
// ============================================

/**
 * Actualiza un elemento existente
 * @param {Number} id - ID del elemento a actualizar
 * @param {Object} updates - Propiedades a actualizar
 * @returns {Array} Nuevo array con el elemento actualizado
 */
const updateItem = (id, updates) => {
  const updatedItems = items.map(item =>
    item.id === id
      ? { ...item, ...updates, updatedAt: new Date().toISOString() }
      : item
  );
  saveItems(updatedItems);
  return updatedItems;
};

// ============================================
// TODO 5: CRUD - ELIMINAR ELEMENTO
// ============================================

/**
 * Elimina un elemento por su ID
 * @param {Number} id - ID del elemento a eliminar
 * @returns {Array} Nuevo array sin el elemento eliminado
 */
const deleteItem = id => {
  const filteredItems = items.filter(item => item.id !== id);
  saveItems(filteredItems);
  return filteredItems;
};

// ============================================
// TODO 6: CRUD - TOGGLE ESTADO ACTIVO
// ============================================

/**
 * Alterna el estado activo/inactivo de un elemento
 * @param {Number} id - ID del elemento
 * @returns {Array} Nuevo array con el estado actualizado
 */
const toggleItemActive = id => {
  const updatedItems = items.map(item =>
    item.id === id
      ? { ...item, active: !item.active, updatedAt: new Date().toISOString() }
      : item
  );
  saveItems(updatedItems);
  return updatedItems;
};

/**
 * Elimina todos los elementos inactivos
 * @returns {Array} Nuevo array solo con elementos activos
 */
const clearInactive = () => {
  const activeItems = items.filter(item => item.active);
  saveItems(activeItems);
  return activeItems;
};

// ============================================
// TODO 7: FILTROS Y BÚSQUEDA
// ============================================

/**
 * Filtra elementos por estado (activo/inactivo)
 * @param {Array} itemsToFilter - Array de elementos
 * @param {String} status - 'all' | 'active' | 'inactive'
 * @returns {Array} Elementos filtrados
 */
const filterByStatus = (itemsToFilter, status = 'all') => {
  // TODO: Implementa el filtro por estado
  // - 'all': retorna todos
  // - 'active': filtra donde active === true
  // - 'inactive': filtra donde active === false
  //
  // EJEMPLO:
  // if (status === 'all') return itemsToFilter;
  // if (status === 'active') return itemsToFilter.filter(item => item.active);
  // if (status === 'inactive') return itemsToFilter.filter(item => !item.active);
  // return itemsToFilter;
  
  if (status === 'all') return itemsToFilter;
  if (status === 'active') return itemsToFilter.filter(item => item.active);
  if (status === 'inactive') return itemsToFilter.filter(item => !item.active);
  return itemsToFilter;
};

/**
 * Filtra elementos por categoría
 * @param {Array} itemsToFilter - Array de elementos
 * @param {String} category - Categoría a filtrar o 'all'
 * @returns {Array} Elementos filtrados
 */
const filterByCategory = (itemsToFilter, category = 'all') => {
  // TODO: Implementa el filtro por categoría
  // if (category === 'all') return itemsToFilter;
  // return itemsToFilter.filter(item => item.category === category);
  
  if (category === 'all') return itemsToFilter;
  return itemsToFilter.filter(item => item.category === category);
};

/**
 * Filtra elementos por prioridad
 * @param {Array} itemsToFilter - Array de elementos
 * @param {String} priority - Prioridad a filtrar o 'all'
 * @returns {Array} Elementos filtrados
 */
const filterByPriority = (itemsToFilter, priority = 'all') => {
  // TODO: Similar a filterByCategory
  
  if (priority === 'all') return itemsToFilter;
  return itemsToFilter.filter(item => item.priority === priority);
};

/**
 * Busca elementos por texto en nombre y descripción
 * @param {Array} itemsToFilter - Array de elementos
 * @param {String} query - Texto a buscar
 * @returns {Array} Elementos que coinciden
 */
const searchItems = (itemsToFilter, query) => {
  // TODO: Implementa la búsqueda
  // 1. Si query está vacío, retorna todos
  // 2. Convierte query a minúsculas
  // 3. Filtra donde name o description incluyan el query
  // 4. Usa .toLowerCase() para búsqueda case-insensitive
  //
  // EJEMPLO:
  // if (!query || query.trim() === '') return itemsToFilter;
  // const searchTerm = query.toLowerCase();
  // return itemsToFilter.filter(item =>
  //   item.name.toLowerCase().includes(searchTerm) ||
  //   (item.description ?? '').toLowerCase().includes(searchTerm)
  // );
  
  if (!query || query.trim() === '') return itemsToFilter;
  const searchTerm = query.toLowerCase();
  return itemsToFilter.filter(item =>
    item.name.toLowerCase().includes(searchTerm) ||
    (item.description ?? '').toLowerCase().includes(searchTerm)
  );
};

/**
 * Aplica todos los filtros de forma encadenada
 * @param {Array} itemsToFilter - Array de elementos
 * @param {Object} filters - Objeto con todos los filtros
 * @returns {Array} Elementos filtrados
 */
const applyFilters = (itemsToFilter, filters = {}) => {
  // TODO: Implementa aplicación de filtros encadenada
  // Usa destructuring con default values para los filtros
  //
  // EJEMPLO:
  // const {
  //   status = 'all',
  //   category = 'all',
  //   priority = 'all',
  //   search = ''
  // } = filters;
  //
  // // Encadena los filtros
  // let result = filterByStatus(itemsToFilter, status);
  // result = filterByCategory(result, category);
  // result = filterByPriority(result, priority);
  // result = searchItems(result, search);
  // return result;
  
  const {
    status = 'all',
    category = 'all',
    priority = 'all',
    search = ''
  } = filters;

  let result = filterByStatus(itemsToFilter, status);
  result = filterByCategory(result, category);
  result = filterByPriority(result, priority);
  result = searchItems(result, search);
  return result;
};

// ============================================
// TODO 8: ESTADÍSTICAS
// ============================================

/**
 * Calcula estadísticas generales de la colección
 * @param {Array} itemsToAnalyze - Array de elementos
 * @returns {Object} Objeto con estadísticas
 */
const getStats = (itemsToAnalyze = []) => {
  // TODO: Implementa el cálculo de estadísticas usando reduce
  // Retorna un objeto con:
  // - total: número total de elementos
  // - active: elementos activos
  // - inactive: elementos inactivos
  // - byCategory: objeto con conteo por categoría
  // - byPriority: objeto con conteo por prioridad
  //
  // EJEMPLO:
  // const total = itemsToAnalyze.length;
  // const active = itemsToAnalyze.filter(item => item.active).length;
  // const inactive = total - active;
  //
  // // Usa reduce para agrupar por categoría
  // const byCategory = itemsToAnalyze.reduce((acc, item) => {
  //   acc[item.category] = (acc[item.category] ?? 0) + 1;
  //   return acc;
  // }, {});
  //
  // // Usa reduce para agrupar por prioridad
  // const byPriority = itemsToAnalyze.reduce((acc, item) => {
  //   acc[item.priority] = (acc[item.priority] ?? 0) + 1;
  //   return acc;
  // }, {});
  //
  // return { total, active, inactive, byCategory, byPriority };
  
  const total = itemsToAnalyze.length;
  const active = itemsToAnalyze.filter(item => item.active).length;
  const inactive = total - active;

  const byCategory = itemsToAnalyze.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    return acc;
  }, {});

  const byPriority = itemsToAnalyze.reduce((acc, item) => {
    acc[item.priority] = (acc[item.priority] ?? 0) + 1;
    return acc;
  }, {});

  return { total, active, inactive, byCategory, byPriority };
};

// ============================================
// TODO 9: RENDERIZADO - ELEMENTO INDIVIDUAL
// ============================================

/**
 * Obtiene el emoji de una categoría
 * @param {String} category - Clave de la categoría
 * @returns {String} Emoji de la categoría
 */
const getCategoryEmoji = category => {
  return CATEGORIES[category]?.emoji ?? '📌';
};

/**
 * Formatea una fecha ISO a formato legible
 * @param {String} dateString - Fecha en formato ISO
 * @returns {String} Fecha formateada
 */
const formatDate = dateString => {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Renderiza un elemento individual como HTML
 * @param {Object} item - Objeto del elemento
 * @returns {String} HTML del elemento
 */
const renderItem = item => {
  const { id, name, description, category, priority, active, createdAt, price } = item;

  return `
    <div class="item ${active ? '' : 'inactive'} priority-${priority}" data-item-id="${id}">
      <input type="checkbox" class="item-checkbox" ${active ? 'checked' : ''}>
      <div class="item-content">
        <h3 class="item-name">${name}</h3>
        ${description ? `<p class="item-description">${description}</p>` : ''}
        <div class="item-meta">
          <span class="badge badge-category">${getCategoryEmoji(category)} ${CATEGORIES[category]?.name ?? category}</span>
          <span class="badge badge-priority priority-${priority}">Demanda: ${PRIORITIES[priority]?.name ?? priority}</span>
          ${price ? `<span class="badge" style="background:rgba(160,132,92,0.12);color:#7a5c3a;border:1px solid rgba(160,132,92,0.25);">💰 $${Number(price).toLocaleString('es-CO')}</span>` : ''}
          <span class="item-date">📅 ${formatDate(createdAt)}</span>
        </div>
      </div>
      <div class="item-actions">
        <button class="btn-edit" title="Editar">✏️</button>
        <button class="btn-delete" title="Eliminar">🗑️</button>
      </div>
    </div>
  `;
};

// ============================================
// TODO 10: RENDERIZADO - LISTA COMPLETA
// ============================================

/**
 * Renderiza la lista completa de elementos
 * @param {Array} itemsToRender - Array de elementos a renderizar
 */
const renderItems = itemsToRender => {
  const itemList = document.getElementById('item-list');
  const emptyState = document.getElementById('empty-state');

  if (itemsToRender.length === 0) {
    itemList.innerHTML = '';
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    itemList.innerHTML = itemsToRender.map(renderItem).join('');
  }
};

/**
 * Renderiza las estadísticas en el DOM
 * @param {Object} stats - Objeto con estadísticas
 */
const renderStats = stats => {
  document.getElementById('stat-total').textContent = stats.total;
  document.getElementById('stat-active').textContent = stats.active;
  document.getElementById('stat-inactive').textContent = stats.inactive;

  const statsDetails = document.getElementById('stats-details');
  const cards = [
    { label: 'Total Productos', value: stats.total, emoji: '🌱' },
    { label: 'Disponibles', value: stats.active, emoji: '✅' },
    { label: 'Agotados', value: stats.inactive, emoji: '📋' },
    ...Object.entries(stats.byCategory).map(([cat, count]) => ({
      label: CATEGORIES[cat]?.name ?? cat,
      value: count,
      emoji: getCategoryEmoji(cat),
    })),
  ];

  statsDetails.innerHTML = cards
    .map(
      ({ label, value, emoji }) => `
      <div class="stat-card">
        <h4>${emoji} ${label}</h4>
        <p>${value}</p>
      </div>
    `
    )
    .join('');
};

// ============================================
// TODO 11: EVENT HANDLERS
// ============================================

/**
 * Maneja el envío del formulario (crear/editar)
 * @param {Event} e - Evento del formulario
 */
const handleFormSubmit = e => {
  e.preventDefault();

  // Obtén los valores del formulario del nuevo diseño
  const name = document.getElementById('item-name').value.trim();
  const category = document.getElementById('item-category').value;
  const price = document.getElementById('item-price').value;
  const description = document.getElementById('item-description').value.trim();
  const status = document.getElementById('item-status').value;

  // Valida que los campos obligatorios no estén vacíos
  if (!name || !category || !price) {
    alert('Por favor completa: Nombre, Categoría y Precio');
    return;
  }

  // Crea el objeto con los datos del producto
  const itemData = {
    name,
    category,
    price: Number(price),
    description,
    priority: 'medium' // Demanda predeterminada
  };

  // Si hay editingItemId, actualiza; si no, crea nuevo
  if (editingItemId) {
    items = updateItem(editingItemId, itemData);
  } else {
    items = createItem(itemData);
    // Si seleccionó "Agotado", marca como inactivo
    if (status === 'inactive') {
      items = toggleItemActive(items[items.length - 1].id);
    }
  }

  // Resetea el formulario y re-renderiza
  resetForm();
  renderItems(applyCurrentFilters());
  renderStats(getStats(items));
};

/**
 * Maneja el click en checkbox de un elemento
 * @param {Number} itemId - ID del elemento
 */
const handleItemToggle = itemId => {
  items = toggleItemActive(itemId);
  renderItems(applyCurrentFilters());
  renderStats(getStats(items));
};

/**
 * Maneja el click en botón editar
 * @param {Number} itemId - ID del elemento a editar
 */
const handleItemEdit = itemId => {
  const itemToEdit = items.find(item => item.id === itemId);
  if (!itemToEdit) return;

  document.getElementById('item-name').value = itemToEdit.name;
  document.getElementById('item-description').value = itemToEdit.description ?? '';
  document.getElementById('item-category').value = itemToEdit.category;
  document.getElementById('item-price').value = itemToEdit.price ?? '';
  document.getElementById('item-status').value = itemToEdit.active ? 'active' : 'inactive';

  document.getElementById('form-title').textContent = '✏️ Editar Producto';
  document.getElementById('submit-btn').textContent = '💾 Actualizar';
  document.getElementById('cancel-btn').style.display = 'inline-block';

  editingItemId = itemId;
  document.getElementById('item-form').scrollIntoView({ behavior: 'smooth' });
};

/**
 * Maneja el click en botón eliminar
 * @param {Number} itemId - ID del elemento a eliminar
 */
const handleItemDelete = itemId => {
  if (!confirm('Estas seguro que deseas eliminar este producto?')) return;
  items = deleteItem(itemId);
  renderItems(applyCurrentFilters());
  renderStats(getStats(items));
  if (editingItemId === itemId) resetForm();
};

/**
 * Obtiene los filtros actuales del DOM
 * @returns {Object} Objeto con los valores de los filtros
 */
const getCurrentFilters = () => {
  return {
    status: document.getElementById('filter-status').value,
    category: document.getElementById('filter-category').value,
    priority: document.getElementById('filter-priority').value,
    search: document.getElementById('search-input').value
  };
};

/**
 * Aplica los filtros actuales y retorna los elementos filtrados
 * @returns {Array} Elementos filtrados
 */
const applyCurrentFilters = () => {
  const filters = getCurrentFilters();
  return applyFilters(items, filters);
};

/**
 * Maneja cambios en los filtros
 */
const handleFilterChange = () => {
  const filteredItems = applyCurrentFilters();
  renderItems(filteredItems);
};

/**
 * Resetea el formulario a su estado inicial
 */
const resetForm = () => {
  document.getElementById('item-form').reset();
  document.getElementById('form-title').textContent = '➕ Nuevo Producto';
  document.getElementById('submit-btn').textContent = '🌱 Agregar';
  document.getElementById('cancel-btn').style.display = 'none';
  document.getElementById('item-status').value = 'active';
  editingItemId = null;
};

// ============================================
// TODO 12: EVENT LISTENERS
// ============================================

/**
 * Adjunta todos los event listeners necesarios
 */
const attachEventListeners = () => {
  document.getElementById('item-form').addEventListener('submit', handleFormSubmit);
  document.getElementById('cancel-btn').addEventListener('click', resetForm);

  document.getElementById('filter-status').addEventListener('change', handleFilterChange);
  document.getElementById('filter-category').addEventListener('change', handleFilterChange);
  document.getElementById('filter-priority').addEventListener('change', handleFilterChange);
  document.getElementById('search-input').addEventListener('input', handleFilterChange);

  document.getElementById('clear-inactive').addEventListener('click', () => {
    if (confirm('¿Eliminar todos los productos agotados?')) {
      items = clearInactive();
      renderItems(applyCurrentFilters());
      renderStats(getStats(items));
    }
  });

  document.getElementById('item-list').addEventListener('click', e => {
    const itemElement = e.target.closest('.item');
    if (!itemElement) return;

    const itemId = parseInt(itemElement.dataset.itemId);

    if (e.target.classList.contains('item-checkbox')) {
      handleItemToggle(itemId);
    } else if (e.target.classList.contains('btn-edit')) {
      handleItemEdit(itemId);
    } else if (e.target.classList.contains('btn-delete')) {
      handleItemDelete(itemId);
    }
  });
};

// ============================================
// TODO 13: INICIALIZACIÓN
// ============================================

/**
 * Inicializa la aplicación
 */
const init = () => {
  items = loadItems();
  renderItems(items);
  renderStats(getStats(items));
  attachEventListeners();
  console.log('✅ Tienda de Productos Orgánicos inicializada correctamente');
};

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);

// ============================================
// CHECKLIST DE VERIFICACIÓN
// ============================================
// Después de completar todos los TODOs, verifica:
//
// FUNCIONALIDAD:
// ✓ Puedo crear nuevos elementos
// ✓ Puedo editar elementos existentes
// ✓ Puedo eliminar elementos
// ✓ Puedo marcar como activo/inactivo
// ✓ Los filtros funcionan correctamente
// ✓ La búsqueda funciona en tiempo real
// ✓ Las estadísticas se actualizan
// ✓ Los datos persisten al recargar (localStorage)
//
// CÓDIGO:
// ✓ Uso spread operator para copiar arrays/objetos
// ✓ Uso array methods (map, filter, reduce, find)
// ✓ NUNCA muto el estado directamente
// ✓ Default parameters donde corresponde
// ✓ Destructuring para extraer propiedades
// ✓ Template literals para todo el HTML
// ✓ Comentarios en español
// ✓ Nomenclatura técnica en inglés
//
// DOMINIO:
// ✓ Adaptado completamente a mi dominio asignado
// ✓ Categorías específicas de mi dominio
// ✓ Propiedades adicionales relevantes
// ✓ Emojis y textos coherentes con el dominio