import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import ColorPicker from './components/ColorPicker'
import './App.css'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false)
  const [selectedColor, setSelectedColor] = useState(null)

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen)
  }

  const toggleColorPicker = () => {
    setIsColorPickerOpen(!isColorPickerOpen)
  }

  const handleColorSelect = (colorName) => {
    setSelectedColor(colorName)
    console.log('Color seleccionado:', colorName)
    setIsColorPickerOpen(false)
  }

  return (
    <div className="text-white font-sans border border-black min-h-dvh bg-gradient-to-b from-black via-sky-950 to-gray-800">
      <div className="relative w-full">
        {/* Imagen de fondo */}
        <img 
          src="/assets/imagen-sistema.png" 
          alt="imagen-sistema"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 pointer-events-none select-none"
          style={{ minHeight: '100px', height: '100%', maxHeight: 'none' }}
        />
        
        <div className="relative z-10">
          <Header 
            onLoginClick={toggleModal}
            onColorPickerClick={toggleColorPicker}
          />
          <Hero />
        </div>
      </div>

      <About />
      <Services />
      <Contact />
      <Footer />

      <LoginModal isOpen={isModalOpen} onClose={toggleModal} />
      
      {isColorPickerOpen && (
        <ColorPicker 
          onColorSelect={handleColorSelect}
          onClose={() => setIsColorPickerOpen(false)}
        />
      )}
    </div>
  )
}

export default App
