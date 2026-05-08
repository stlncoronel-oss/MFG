import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, LayoutGrid, List } from 'lucide-react';
import { SAMPLE_PRODUCTS, SAMPLE_CATEGORIES } from '../data/sampleData';
import ProductCard from '../components/ProductCard';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const categoryFilter = searchParams.get('category') || 'todos';

  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter(product => {
      const matchesCategory = categoryFilter === 'todos' || product.category === categoryFilter;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, searchTerm]);

  return (
    <div className="py-12 bg-neutral-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tighter mb-4">Catálogo de Productos</h1>
          <p className="text-neutral-500 max-w-2xl text-sm italic">
            Explora nuestra selección premium de repuestos y accesorios automotrices. 
            Si no encuentras lo que buscas, contáctanos directamente.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-8">
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-4 flex items-center">
                <Search size={14} className="mr-2" /> Buscar
              </h3>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ej: Pastillas..."
                  className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-lg text-sm focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-4 flex items-center">
                <Filter size={14} className="mr-2" /> Categorías
              </h3>
              <div className="flex flex-col space-y-2">
                <button 
                  onClick={() => setSearchParams({})}
                  className={`text-left px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    categoryFilter === 'todos' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-neutral-600 hover:bg-white hover:text-red-600'
                  }`}
                >
                  Todos los productos
                </button>
                {SAMPLE_CATEGORIES.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setSearchParams({ category: cat.id })}
                    className={`text-left px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      categoryFilter === cat.id ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-neutral-600 hover:bg-white hover:text-red-600'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-6">
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
                Mostrando {filteredProducts.length} productos
              </p>
              <div className="hidden sm:flex items-center space-x-2 text-neutral-400">
                <LayoutGrid size={18} className="text-red-600" />
                <List size={18} />
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center bg-white rounded-2xl border border-dashed border-neutral-300">
                <div className="p-4 bg-neutral-50 rounded-full inline-block mb-4">
                  <Search size={40} className="text-neutral-300" />
                </div>
                <h3 className="text-xl font-black tracking-tight mb-2 text-neutral-900">No encontramos resultados</h3>
                <p className="text-neutral-500 max-w-xs mx-auto text-sm">
                  Intenta con otros términos o cambia la categoría de búsqueda.
                </p>
                <button 
                  onClick={() => { setSearchTerm(''); setSearchParams({}); }}
                  className="mt-6 text-red-600 font-bold text-sm"
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
