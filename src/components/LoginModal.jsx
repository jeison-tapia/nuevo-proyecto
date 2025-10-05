import React from 'react'

const LoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí puedes agregar la lógica de autenticación
    console.log('Formulario enviado')
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 text-center">
          Iniciar Sesión
        </h2>
        <form onSubmit={handleSubmit}>
          <label className="block mb-2 text-white">Correo electrónico</label>
          <input 
            type="email" 
            className="w-full px-4 py-2 mb-4 rounded bg-gray-700 text-white border border-gray-600" 
            placeholder="usuario@correo.com" 
            required
          />

          <label className="block mb-2 text-white">Contraseña</label>
          <input 
            type="password" 
            className="w-full px-4 py-2 mb-2 rounded bg-gray-700 text-white border border-gray-600" 
            placeholder="********" 
            required
          />

          <div className="text-right mb-4">
            <a href="#" className="text-sm text-orange-400 hover:text-orange-300">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <label className="block mb-2 text-white">Rol</label>
          <select className="w-full px-4 py-2 mb-6 rounded bg-gray-700 text-white border border-gray-600">
            <option value="admin">Administrador</option>
            <option value="vendedor">Vendedor</option>
          </select>

          <button 
            type="submit" 
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded"
          >
            Entrar
          </button>
        </form>
        <button 
          onClick={onClose} 
          className="mt-4 text-gray-400 hover:text-white text-sm block text-center"
        >
          Cerrar
        </button>
      </div>
    </div>
  )
}

export default LoginModal
