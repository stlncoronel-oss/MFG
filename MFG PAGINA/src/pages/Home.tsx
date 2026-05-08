import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Truck, Clock, ShieldCheck, Zap, Phone } from 'lucide-react';
import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from '../data/sampleData';
import ProductCard from '../components/ProductCard';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-neutral-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-red-500 uppercase border border-red-500/30 bg-red-500/10 rounded-full">
              Liderazgo Automotriz
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-none tracking-tighter mb-6">
              PRODUCTOS QUE <br />
              REALMENTE <span className="text-red-600">FUNCIONAN</span>.
            </h1>
            <p className="text-lg text-neutral-300 mb-10 max-w-lg leading-relaxed">
              Consigue repuestos, accesorios y herramientas de alta calidad. Envíos a todo el país y entregas programadas que se adaptan a tu ritmo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/catalogo" 
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded shadow-lg shadow-red-600/20"
              >
                Ver Catálogo
                <ChevronRight size={18} className="ml-2" />
              </Link>
              <a 
                href="https://wa.me/593978795846" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white border border-white/20 hover:bg-white/10 transition-all rounded"
              >
                Asesoría WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Stat/Quick Info */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-neutral-900/80 backdrop-blur-sm border-t border-white/5 py-8 hidden lg:block">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-4 gap-8">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-red-600/10 rounded-lg text-red-600"><Truck size={24} /></div>
              <div>
                <p className="text-white text-sm font-bold uppercase tracking-wider">Envíos Nacionales</p>
                <p className="text-neutral-400 text-xs">A todo el país</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 border-l border-white/10 pl-8">
              <div className="p-2 bg-red-600/10 rounded-lg text-red-600"><Clock size={24} /></div>
              <div>
                <p className="text-white text-sm font-bold uppercase tracking-wider">Entregas Programadas</p>
                <p className="text-neutral-400 text-xs">Mar, Jue y Sáb</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 border-l border-white/10 pl-8">
              <div className="p-2 bg-red-600/10 rounded-lg text-red-600"><ShieldCheck size={24} /></div>
              <div>
                <p className="text-white text-sm font-bold uppercase tracking-wider">Garantía Total</p>
                <p className="text-neutral-400 text-xs">Productos certificados</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 border-l border-white/10 pl-8">
              <div className="p-2 bg-red-600/10 rounded-lg text-red-600"><Zap size={24} /></div>
              <div>
                <p className="text-white text-sm font-bold uppercase tracking-wider">Compra Rápida</p>
                <p className="text-neutral-400 text-xs">Sin complicaciones</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-red-600 mb-2">Explora</h2>
              <h3 className="text-4xl font-black tracking-tighter">Categorías Destacadas</h3>
            </div>
            <Link to="/catalogo" className="text-sm font-bold text-red-600 hover:underline flex items-center">
              Ver todo <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAMPLE_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                whileHover={{ y: -10 }}
                className="group relative h-72 overflow-hidden rounded-xl bg-neutral-100"
              >
                <img 
                  src={cat.imageUrl} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h4 className="text-2xl font-black text-white tracking-tighter mb-1">{cat.name}</h4>
                  <Link 
                    to={`/catalogo?category=${cat.id}`}
                    className="text-white/70 text-xs font-bold uppercase tracking-wider group-hover:text-red-500 transition-colors"
                  >
                    Explorar ahora
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-red-600 mb-2">Lo más buscado</h2>
            <h3 className="text-4xl font-black tracking-tighter">Nuestros Favoritos</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SAMPLE_PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link 
              to="/catalogo" 
              className="inline-flex items-center px-12 py-4 text-sm font-bold border-2 border-neutral-900 hover:bg-neutral-900 hover:text-white transition-all rounded"
            >
              Ver Catálogo Completo
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-red-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <Zap size={400} className="text-white" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 italic">
            ¿NECESITAS AYUDA CON TU REPUESTO?
          </h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Hablamos por WhatsApp para confirmarte compatibilidad técnica y disponibilidad inmediata.
          </p>
          <a 
            href="https://wa.me/593978795846" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-12 py-6 text-lg font-black bg-white text-red-600 hover:bg-neutral-100 transition-all rounded-full shadow-2xl"
          >
            <Phone className="mr-3" />
            CONTÁCTANOS AHORA
          </a>
        </div>
      </section>
    </div>
  );
}
