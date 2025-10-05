import React from 'react'

const Contact = () => {
  return (
    <section id="contacto" className="px-6 py-12">
      <h3 className="text-3xl font-bold text-orange-400 mb-4">Contáctanos</h3>
      <p className="text-gray-300 mb-4">
        ¿Tienes dudas? Escríbenos directamente por WhatsApp o completa el formulario.
      </p>
      <a 
        href="https://wa.me/57XXXXXXXXXX" 
        target="_blank" 
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
      >
        WhatsApp
      </a>
    </section>
  )
}

export default Contact
