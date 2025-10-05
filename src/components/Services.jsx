import React from 'react'

const Services = () => {
  return (
    <section id="Servicios" className="px-6 py-12">
      <h3 className="text-3xl font-bold text-orange-400 mb-4">Servicios</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {/* Servicio 1 */}
        <div className="bg-gray-800 p-6 text-center flex flex-col items-center justify-center rounded shadow">
          <h4 className="text-xl font-semibold text-white mb-2">Laptos HP 14</h4>
          <p className="text-gray-400 mb-2">Core I3-11Gen.</p>
          <p className="text-gray-400 mb-2">Mem Ram 8Gb.</p>
          <img 
            src="/assets/producto1.png" 
            alt="Servicio 1" 
            className="mx-auto w-32 h-32 object-contain"
          />
        </div>
        
        {/* Servicio 2 */}
        <div className="bg-gray-800 p-6 text-center flex flex-col items-center justify-center rounded shadow">
          <h4 className="text-xl font-semibold text-white mb-2">Combo Teclado-Mouse</h4>
          <p className="text-gray-400 mb-2">Arus Gamer.</p>
          <img 
            src="/assets/producto2.jpg" 
            alt="Servicio 2" 
            className="mx-auto w-32 h-32 object-contain"
          />
        </div>
        
        {/* Servicio 3 */}
        <div className="bg-gray-800 p-6 text-center flex flex-col items-center justify-center rounded shadow">
          <h4 className="text-xl font-semibold text-white mb-2">Pc Gamer</h4>
          <p className="text-gray-400 mb-2">Descripción breve del producto.</p>
          <img 
            src="/assets/producto3.jpg" 
            alt="Servicio 3" 
            className="mx-auto w-32 h-32 object-contain"
          />
        </div>
      </div>
    </section>
  )
}

export default Services
