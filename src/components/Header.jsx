import React from 'react'

const Header = ({ onLoginClick, onColorPickerClick }) => {
  return (
    <header className="flex justify-between items-center px-6 py-4">
      <img 
        src="/assets/logo.jpg" 
        alt="logo" 
        className="w-10 h-9 absolute top-1 left-1 rounded-full hover:scale-110 transition-transform duration-300 z-20"
      />
      <h1 className="text-2xl font-bold mx-auto ml-6 z-10">
        Software Tecnológicos M&J
      </h1>
      <nav className="flex space-x-6 z-10 ml-auto">
        <a 
          href="#acerca" 
          className="text-orange-400 hover:text-orange-300 font-medium hover:scale-110 transition-transform duration-300"
        >
          Sobre Nosotros
        </a>
        <a 
          href="#productos" 
          className="text-orange-400 hover:text-orange-300 font-medium hover:scale-110 transition-transform duration-300"
        >
          Productos
        </a>
        <a 
          href="#contacto" 
          className="text-orange-400 hover:text-orange-300 font-medium hover:scale-110 transition-transform duration-300"
        >
          Servicios
        </a>
        <button 
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded hover:scale-110 transition-transform duration-300"
          onClick={onLoginClick}
        >
          Iniciar sesión
        </button>
        <button 
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded ml-4 hover:scale-110 transition-transform duration-300"
          onClick={onColorPickerClick}
        >
          Selector de Colores
        </button>
      </nav>
    </header>
  )
}

export default Header
