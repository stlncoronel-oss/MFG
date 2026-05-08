import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, Truck, Calendar, ChevronRight, User, Phone, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { db, auth, OperationType, handleFirestoreError } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Order } from '../types';

const CITIES = ['Quito', 'Guayaquil', 'Cuenca', 'Manta', 'Ambato', 'Ibarra', 'Loja', 'Machala', 'Santo Domingo', 'Portoviejo', 'Durán', 'Esmeraldas', 'Quevedo', 'Otras ciudades'];
const DELIVERY_DAYS = ['Martes', 'Jueves', 'Sábado'];

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Review, 2: Shipping Info
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Quito',
    deliveryDay: 'Martes' as const,
  });

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);
    try {
      const orderData: Order = {
        customerName: formData.name,
        customerPhone: formData.phone,
        city: formData.city,
        deliveryDay: formData.deliveryDay,
        items: cart,
        total: cartTotal,
        status: 'pendiente',
        createdAt: serverTimestamp(),
        userId: auth.currentUser?.uid || null
      };

      const docRef = await addDoc(collection(db, 'orders'), orderData);
      
      // WhatsApp message generation
      const message = `*NUEVO PEDIDO - MFG PRODUCTOS*%0A%0A*Cliente:* ${formData.name}%0A*Telf:* ${formData.phone}%0A*Ciudad:* ${formData.city}%0A*Entrega Programada:* ${formData.deliveryDay}%0A%0A*Productos:*%0A${cart.map(item => `- ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`).join('%0A')}%0A%0A*TOTAL:* $${cartTotal.toFixed(2)}`;
      
      clearCart();
      window.open(`https://wa.me/593978795846?text=${message}`, '_blank');
      navigate('/pedido-confirmado');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'orders');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && step === 1) {
    return (
      <div className="py-20 text-center">
        <div className="max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6 text-neutral-400">
            <Trash2 size={40} />
          </div>
          <h2 className="text-2xl font-black tracking-tighter mb-4">Tu carrito está vacío</h2>
          <p className="text-neutral-500 mb-8 italic">Parece que aún no has agregado productos a tu pedido.</p>
          <Link 
            to="/catalogo" 
            className="inline-flex items-center px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-neutral-900 transition-all shadow-lg shadow-red-600/20"
          >
            Ir al catálogo <ChevronRight size={18} className="ml-2" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-neutral-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= 1 ? 'bg-red-600 text-white' : 'bg-neutral-200 text-neutral-500'}`}>1</div>
            <div className={`h-px w-8 transition-colors ${step >= 2 ? 'bg-red-600' : 'bg-neutral-200'}`} />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= 2 ? 'bg-red-600 text-white' : 'bg-neutral-200 text-neutral-500'}`}>2</div>
          </div>
          <h1 className="text-3xl font-black tracking-tighter uppercase">
            {step === 1 ? 'Tu Carrito' : 'Datos del Pedido'}
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm"
                >
                  <table className="w-full text-left">
                    <thead className="bg-neutral-50 border-b border-neutral-200">
                      <tr>
                        <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-neutral-400">Producto</th>
                        <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-neutral-400 hidden sm:table-cell">Cantidad</th>
                        <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-neutral-400 text-right">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {cart.map(item => (
                        <tr key={item.id}>
                          <td className="px-6 py-6">
                            <div className="flex items-center space-x-4">
                              <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-neutral-100 flex-shrink-0" />
                              <div>
                                <h4 className="text-sm font-bold text-neutral-900">{item.name}</h4>
                                <p className="text-xs text-neutral-400 capitalize">{item.category}</p>
                                <div className="sm:hidden mt-2 flex items-center border border-neutral-200 rounded overflow-hidden w-24">
                                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-neutral-50"><Minus size={14} /></button>
                                  <span className="flex-grow text-center text-xs font-bold">{item.quantity}</span>
                                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-neutral-50"><Plus size={14} /></button>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-6 hidden sm:table-cell">
                            <div className="flex items-center border border-neutral-200 rounded-lg overflow-hidden w-32">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-neutral-100"><Minus size={16} /></button>
                              <span className="flex-grow text-center font-bold text-sm tracking-tighter">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-neutral-100"><Plus size={16} /></button>
                            </div>
                          </td>
                          <td className="px-6 py-6 text-right">
                            <div className="flex flex-col items-end">
                              <span className="text-sm font-black text-neutral-900">${(item.price * item.quantity).toFixed(2)}</span>
                              <button 
                                onClick={() => removeFromCart(item.id)}
                                className="text-xs text-red-500 font-bold hover:underline mt-1"
                              >
                                Eliminar
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              ) : (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <form id="order-form" onSubmit={handleOrderSubmit} className="space-y-6">
                    <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
                      <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-neutral-400 mb-2">Información Personal</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-300" size={18} />
                            <input 
                              type="text" 
                              required 
                              placeholder="Nombre Completo"
                              className="w-full pl-12 pr-4 py-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:ring-2 focus:ring-red-600 outline-none transition-all"
                              value={formData.name}
                              onChange={e => setFormData({...formData, name: e.target.value})}
                            />
                          </div>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-300" size={18} />
                            <input 
                              type="tel" 
                              required 
                              placeholder="Número de WhatsApp"
                              className="w-full pl-12 pr-4 py-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:ring-2 focus:ring-red-600 outline-none transition-all"
                              value={formData.phone}
                              onChange={e => setFormData({...formData, phone: e.target.value})}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-neutral-50">
                        <div>
                          <label className="block text-xs font-black uppercase tracking-widest text-neutral-400 mb-4 flex items-center">
                            <MapPin size={14} className="mr-2" /> Ciudad de Envío
                          </label>
                          <select 
                            className="w-full px-4 py-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:ring-2 focus:ring-red-600 outline-none transition-all"
                            value={formData.city}
                            onChange={e => setFormData({...formData, city: e.target.value})}
                          >
                            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-black uppercase tracking-widest text-neutral-400 mb-4 flex items-center">
                            <Calendar size={14} className="mr-2" /> Día de Entrega
                          </label>
                          <div className="flex gap-2">
                            {DELIVERY_DAYS.map(day => (
                              <button 
                                key={day}
                                type="button"
                                onClick={() => setFormData({...formData, deliveryDay: day as any})}
                                className={`flex-grow py-3 px-2 rounded-xl text-[10px] font-black uppercase transition-all border ${
                                  formData.deliveryDay === day ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-neutral-50 border-neutral-200 text-neutral-400 hover:border-red-600'
                                }`}
                              >
                                {day}
                              </button>
                            ))}
                          </div>
                          <p className="text-[10px] text-neutral-400 mt-2 italic">* Entregas programadas según disponibilidad.</p>
                        </div>
                      </div>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-1">
            <div className="bg-neutral-900 rounded-2xl p-8 sticky top-24 text-white">
              <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6">Resumen de Pedido</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/60">Subtotal</span>
                  <span className="font-bold tracking-tighter">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/60">Envío</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-red-500">A Cotizar</span>
                </div>
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black uppercase tracking-tighter">Total</span>
                  <span className="text-2xl font-black tracking-tighter text-red-600">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              {step === 1 ? (
                <button 
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-red-600 text-white font-black uppercase text-sm tracking-widest rounded-xl hover:bg-white hover:text-red-600 transition-all flex items-center justify-center group"
                >
                  Continuar Pedido
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <div className="space-y-4">
                  <button 
                    form="order-form"
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-red-600 text-white font-black uppercase text-sm tracking-widest rounded-xl hover:bg-white hover:text-red-600 transition-all flex items-center justify-center disabled:opacity-50"
                  >
                    {loading ? 'Procesando...' : 'Finalizar y WhatsApp'}
                    {!loading && <ArrowRight size={18} className="ml-2" />}
                  </button>
                  <button 
                    onClick={() => setStep(1)}
                    className="w-full py-2 text-white/40 font-bold uppercase text-[10px] tracking-widest hover:text-white transition-colors"
                  >
                    Volver al Carrito
                  </button>
                </div>
              )}

              <div className="mt-8 space-y-4">
                <div className="flex items-start space-x-3 text-white/40">
                  <Truck size={16} className="mt-1" />
                  <p className="text-xs">Envíos a todo el Ecuador mediante Courier certificado.</p>
                </div>
                <div className="flex items-start space-x-3 text-white/40">
                  <Calendar size={16} className="mt-1" />
                  <p className="text-xs">Selecciona tu día preferido para recibo de mercadería.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
