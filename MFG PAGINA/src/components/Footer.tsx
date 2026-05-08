import { Link } from 'react-router-dom';
import { Phone, MapPin, Wrench, ShieldCheck, Truck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4 text-white">
              <span className="text-2xl font-black tracking-tighter text-red-600">MFG</span>
              <span className="text-sm font-bold uppercase tracking-widest">Productos que funcionan</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed mb-6">
              Tu tienda online de confianza para repuestos, accesorios y herramientas automotrices. 
              Calidad que se siente en cada kilómetro.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest font-bold text-neutral-500">Contacto Directo</span>
                <a href="tel:0978795846" className="text-lg font-bold text-white hover:text-red-500 transition-colors">0978795846</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Empresa</h4>
            <Link to="/" className="text-sm hover:text-white transition-colors">Inicio</Link>
            <Link to="/catalogo" className="text-sm hover:text-white transition-colors">Catálogo</Link>
            <Link to="/envios" className="text-sm hover:text-white transition-colors">Envíos y Entregas</Link>
          </div>

          {/* Value Props */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Servicios</h4>
            <div className="flex items-start space-x-3">
              <Truck size={18} className="text-red-600 mt-1" />
              <span className="text-sm">Envíos a todo el país</span>
            </div>
            <div className="flex items-start space-x-3">
              <ShieldCheck size={18} className="text-red-600 mt-1" />
              <span className="text-sm">Garantía de calidad</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} MFG Productos que funcionan. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
