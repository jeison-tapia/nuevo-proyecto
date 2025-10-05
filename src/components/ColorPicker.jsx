import React from 'react'

const ColorPicker = ({ onColorSelect, onClose }) => {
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
  ]

  const handleColorSelect = (colorName) => {
    onColorSelect(colorName)
  }

  return (
    <div className="fixed inset-0 z-50" onClick={onClose}>
      <div 
        className="absolute bg-gray-800 border border-gray-600 rounded-lg p-2 max-h-80 overflow-y-auto"
        style={{ 
          top: '100px', 
          right: '20px',
          minWidth: '200px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="color-picker-header">
          Seleccionar Color
        </div>
        
        {/* Opciones de colores */}
        {colors.map((color, index) => (
          <div 
            key={index}
            className="color-option"
            onClick={() => handleColorSelect(color.name)}
          >
            <div className={`color-swatch ${color.class}`}></div>
            <span>{color.label}</span>
          </div>
        ))}
        
        {/* Footer */}
        <div className="color-picker-footer">
          <button 
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded text-sm"
            onClick={onClose}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ColorPicker
