// main.js
const modal = document.getElementById('loginModal');
const loginBtn = document.querySelector('button.bg-orange-500');

// main.js
function toggleModal() {
  const modal = document.getElementById('loginModal');
  modal.classList.toggle('hidden');
}

// Función para crear el selector de colores
function createColorPicker() {
  const colorPicker = document.createElement('div');
  colorPicker.className = 'color-picker-container';
  colorPicker.style.position = 'absolute';
  colorPicker.style.top = '100%';
  colorPicker.style.left = '0';
  colorPicker.style.zIndex = '1000';
  colorPicker.style.minWidth = '200px';
  
  // Header
  const header = document.createElement('div');
  header.className = 'color-picker-header';
  header.textContent = 'Seleccionar Color';
  colorPicker.appendChild(header);
  
  // Opciones de colores
  const colors = [
    { name: 'bg-black', class: 'color-black', label: 'bg-black' },
    { name: 'bg-gray-700', class: 'color-slate-600', label: 'bg-gray-700' },
    { name: 'bg-gray-800', class: 'color-slate-700', label: 'bg-gray-800' },
    { name: 'bg-gray-900', class: 'color-slate-800', label: 'bg-gray-900' },
    { name: 'bg-green-500', class: 'color-green-500', label: 'bg-green-500' },
    { name: 'bg-green-600', class: 'color-green-600', label: 'bg-green-600' },
    { name: 'bg-opacity-50', class: 'color-opacity-50', label: 'bg-opacity-50' },
    { name: 'bg-orange-500', class: 'color-orange-500', label: 'bg-orange-500' },
    { name: 'bg-orange-600', class: 'color-orange-600', label: 'bg-orange-600' },
    { name: 'border-gray-600', class: 'color-border-gray-600', label: 'border-gray-600' }
  ];
  
  colors.forEach(color => {
    const option = document.createElement('div');
    option.className = 'color-option';
    option.onclick = () => selectColor(color.name);
    
    const swatch = document.createElement('div');
    swatch.className = `color-swatch ${color.class}`;
    
    const label = document.createElement('span');
    label.textContent = color.label;
    label.style.color = '#ec4899'; // Color rosa similar al de la imagen
    label.style.fontSize = '14px';
    label.style.fontFamily = 'monospace';
    
    option.appendChild(swatch);
    option.appendChild(label);
    colorPicker.appendChild(option);
  });
  
  // Footer con botón de insertar
  const footer = document.createElement('div');
  footer.className = 'color-picker-footer';
  
  const insertBtn = document.createElement('button');
  insertBtn.textContent = 'Insertar (+)';
  insertBtn.onclick = () => {
    // Aquí puedes agregar la lógica para insertar el color seleccionado
    console.log('Color seleccionado:', selectedColor);
    hideColorPicker();
  };
  
  footer.appendChild(insertBtn);
  colorPicker.appendChild(footer);
  
  return colorPicker;
}

// Variable para almacenar el color seleccionado
let selectedColor = null;

// Función para seleccionar un color
function selectColor(colorName) {
  selectedColor = colorName;
  
  // Remover selección previa
  document.querySelectorAll('.color-option').forEach(option => {
    option.style.backgroundColor = '';
  });
  
  // Marcar como seleccionado
  event.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.3)';
}

// Función para mostrar el selector de colores
function showColorPicker(triggerElement) {
  hideColorPicker(); // Ocultar si ya está visible
  
  const colorPicker = createColorPicker();
  document.body.appendChild(colorPicker);
  
  // Posicionar el selector
  const rect = triggerElement.getBoundingClientRect();
  colorPicker.style.position = 'fixed';
  colorPicker.style.top = (rect.bottom + 5) + 'px';
  colorPicker.style.left = rect.left + 'px';
  colorPicker.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.5)';
  
  // Ocultar al hacer clic fuera
  document.addEventListener('click', hideColorPickerOnClickOutside);
}

// Función para ocultar el selector de colores
function hideColorPicker() {
  const existingPicker = document.querySelector('.color-picker-container');
  if (existingPicker) {
    existingPicker.remove();
  }
  document.removeEventListener('click', hideColorPickerOnClickOutside);
}

// Función para ocultar al hacer clic fuera
function hideColorPickerOnClickOutside(event) {
  if (!event.target.closest('.color-picker-container')) {
    hideColorPicker();
  }
}

// Agregar botón de selector de colores al header
document.addEventListener('DOMContentLoaded', function() {
  const header = document.querySelector('header');
  const colorPickerBtn = document.createElement('button');
  colorPickerBtn.className = 'bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded ml-4';
  colorPickerBtn.textContent = 'Selector de Colores';
  colorPickerBtn.onclick = (e) => {
    e.preventDefault();
    showColorPicker(colorPickerBtn);
  };
  
  const nav = header.querySelector('nav');
  nav.appendChild(colorPickerBtn);
});

loginBtn.addEventListener('click', (e) => {
  e.preventDefault();
  toggleModal();
});
