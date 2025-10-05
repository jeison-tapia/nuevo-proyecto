import React from 'react'

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 py-12">
      <div className="md:w-1/2">
        <h2 className="text-4xl font-bold mb-4">
          Impulse la eficiencia y el control de su negocio
        </h2>
        <p className="text-gray-300 mb-6">
          Simplifique la gestión de ventas, inventarios y clientes con nuestro sistema.
        </p>
        <a 
          href="#productos" 
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded"
        >
          Conozca nuestros servicios
        </a>
      </div>
    </section>
  )
}

export default Hero
