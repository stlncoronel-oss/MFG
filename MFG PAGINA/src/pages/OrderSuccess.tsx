import { CheckCircle, Phone, ChevronRight, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function OrderSuccess() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-neutral-50 py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-3xl p-10 border border-neutral-200 shadow-2xl text-center"
      >
        <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-red-600/20 text-white">
          <CheckCircle size={48} />
        </div>
        
        <h1 className="text-3xl font-black tracking-tighter mb-4 uppercase italic">¡Pedido Recibido!</h1>
        <p className="text-neutral-500 mb-8 leading-relaxed">
          Hemos recibido los detalles de tu pedido. Si no se abrió la ventana de WhatsApp automáticamente, por favor contáctanos para confirmar la disponibilidad y el costo de envío.
        </p>

        <div className="space-y-4 mb-10">
          <a 
            href="https://wa.me/593978795846" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full py-4 bg-red-600 text-white font-black uppercase text-sm tracking-widest rounded-xl hover:bg-neutral-900 transition-all"
          >
            <Phone size={18} className="mr-2" /> 
            Confirmar por WhatsApp
          </a>
          
          <div className="flex items-center justify-center p-4 bg-neutral-50 rounded-xl text-neutral-500 text-xs italic">
            <Truck size={14} className="mr-2" />
            Recuerda que las entregas son Mar, Jue y Sáb
          </div>
        </div>

        <Link 
          to="/" 
          className="inline-flex items-center text-sm font-bold text-neutral-400 hover:text-red-600 transition-colors"
        >
          Volver al inicio <ChevronRight size={16} />
        </Link>
      </motion.div>
    </div>
  );
}
