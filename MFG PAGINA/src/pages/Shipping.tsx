import { Truck, Calendar, MapPin, ShieldCheck, ChevronRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function ShippingPage() {
  const regions = [
    { name: 'Sierra', coverage: 'Pichincha, Imbabura, Azuay, etc.', time: '24-48 horas' },
    { name: 'Costa', coverage: 'Guayas, Manabí, El Oro, etc.', time: '48-72 horas' },
    { name: 'Oriente', coverage: 'Napo, Orellana, etc.', time: '3-4 días laborables' }
  ];

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <section className="bg-neutral-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-red-600/10 -skew-x-12 translate-x-12" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-black tracking-tighter mb-4">ENVÍOS Y ENTREGAS</h1>
            <p className="text-xl text-neutral-400 max-w-2xl leading-relaxed">
              Llevamos tus repuestos a donde los necesites. Cobertura nacional con entregas programadas y seguimiento real.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Schedule */}
          <div>
            <div className="flex items-center space-x-2 text-red-600 mb-6">
              <Calendar size={24} />
              <h2 className="text-xl font-black tracking-tight uppercase">Entregas Programadas</h2>
            </div>
            <p className="text-neutral-500 mb-8 max-w-md">
              Para optimizar nuestra logística y asegurar que recibas tus productos en perfectas condiciones, manejamos un calendario de entregas locales y regionales:
            </p>
            <div className="space-y-4">
              {['Martes', 'Jueves', 'Sábado'].map(day => (
                <div key={day} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-neutral-200 shadow-sm">
                  <span className="text-lg font-black tracking-tight">{day}</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-red-600 bg-red-50 px-3 py-1 rounded-full">Disponible</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map/Coverage */}
          <div className="bg-white rounded-3xl p-10 border border-neutral-200 shadow-sm">
            <div className="flex items-center space-x-2 text-red-600 mb-8">
              <MapPin size={24} />
              <h2 className="text-xl font-black tracking-tight uppercase">Cobertura Nacional</h2>
            </div>
            <div className="space-y-8">
              {regions.map(region => (
                <div key={region.name} className="border-b border-neutral-100 pb-6 last:border-0 last:pb-0">
                  <h3 className="font-black text-neutral-900 mb-1">{region.name}</h3>
                  <p className="text-sm text-neutral-500 mb-2">{region.coverage}</p>
                  <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-neutral-400">
                    <Truck size={14} className="mr-2" /> Tiempo estimado: {region.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <div className="p-8 bg-neutral-100 rounded-2xl">
            <ShieldCheck size={32} className="text-neutral-900 mb-6" />
            <h3 className="text-lg font-black tracking-tight mb-2">Embalaje Seguro</h3>
            <p className="text-sm text-neutral-500">Cada pieza es protegida con materiales especiales para evitar daños durante el trayecto.</p>
          </div>
          <div className="p-8 bg-neutral-100 rounded-2xl">
            <Truck size={32} className="text-neutral-900 mb-6" />
            <h3 className="text-lg font-black tracking-tight mb-2">Courier Certificado</h3>
            <p className="text-sm text-neutral-500">Trabajamos con las mejores empresas de transporte del país para tu tranquilidad.</p>
          </div>
          <div className="p-8 bg-neutral-100 rounded-2xl">
            <Phone size={32} className="text-neutral-900 mb-6" />
            <h3 className="text-lg font-black tracking-tight mb-2">Soporte Continuo</h3>
            <p className="text-sm text-neutral-500">¿Dudas con tu envío? Estamos disponibles por WhatsApp para rastrear tu pedido.</p>
          </div>
        </div>

        <div className="mt-20 text-center">
          <Link 
            to="/catalogo" 
            className="inline-flex items-center px-10 py-4 bg-red-600 text-white font-black uppercase tracking-widest text-sm rounded-xl hover:bg-neutral-900 transition-all"
          >
            Comienza tu pedido <ChevronRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
