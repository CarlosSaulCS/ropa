import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import './ProductCatalog.css'

const mockProducts = [
  {
    id: 1,
    name: "Blazer Elegante",
    price: 189.99,
    originalPrice: 229.99,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400",
    category: "mujer",
    description: "Blazer profesional perfecto para el trabajo",
    isOnSale: true
  },
  {
    id: 2,
    name: "Vestido Negro Clásico",
    price: 129.99,
    originalPrice: 159.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
    category: "mujer",
    description: "Vestido elegante para cualquier ocasión",
    isOnSale: true
  },
  {
    id: 3,
    name: "Camisa Blanca Premium",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
    category: "hombre",
    description: "Camisa clásica de algodón premium",
    isOnSale: false
  },
  {
    id: 4,
    name: "Pantalón Chino",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
    category: "hombre",
    description: "Pantalón casual elegante",
    isOnSale: false
  },
  {
    id: 5,
    name: "Abrigo de Lana",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400",
    category: "mujer",
    description: "Abrigo elegante para el invierno",
    isOnSale: true
  },
  {
    id: 6,
    name: "Zapatos Oxford",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",
    category: "accesorios",
    description: "Zapatos clásicos de cuero genuino",
    isOnSale: false
  },
  {
    id: 7,
    name: "Bolso de Cuero",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    category: "accesorios",
    description: "Bolso de cuero de alta calidad",
    isOnSale: true
  },
  {
    id: 8,
    name: "Suéter Cashmere",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400",
    category: "mujer",
    description: "Suéter suave de cashmere",
    isOnSale: false
  },
  {
    id: 9,
    name: "Reloj Clásico",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
    category: "accesorios",
    description: "Reloj elegante de acero inoxidable",
    isOnSale: true
  },
  {
    id: 10,
    name: "Chaqueta de Cuero",
    price: 349.99,
    originalPrice: 449.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
    category: "hombre",
    description: "Chaqueta de cuero genuino",
    isOnSale: true
  }
]

function ProductCatalog({ onAddToCart, selectedCategory, onCategoryChange }) {
  const [localSelectedCategory, setLocalSelectedCategory] = useState(selectedCategory || 'all')

  // Sync with parent component
  useEffect(() => {
    setLocalSelectedCategory(selectedCategory || 'all')
  }, [selectedCategory])

  const handleCategoryChange = (category) => {
    setLocalSelectedCategory(category)
    if (onCategoryChange) {
      onCategoryChange(category)
    }
  }

  const getFilteredProducts = () => {
    if (localSelectedCategory === 'all') {
      return mockProducts
    } else if (localSelectedCategory === 'ofertas') {
      return mockProducts.filter(product => product.isOnSale)
    } else {
      return mockProducts.filter(product => product.category === localSelectedCategory)
    }
  }

  const filteredProducts = getFilteredProducts()

  const getSectionTitle = () => {
    switch (localSelectedCategory) {
      case 'mujer': return 'Colección Mujer'
      case 'hombre': return 'Colección Hombre'
      case 'accesorios': return 'Accesorios'
      case 'ofertas': return 'Ofertas Especiales'
      default: return 'Nuestra Colección'
    }
  }

  const getSectionDescription = () => {
    switch (localSelectedCategory) {
      case 'mujer': return 'Elegancia y estilo para la mujer moderna'
      case 'hombre': return 'Sofisticación y comodidad para el hombre contemporáneo'
      case 'accesorios': return 'Complementos perfectos para completar tu look'
      case 'ofertas': return 'Descuentos especiales en productos seleccionados'
      default: return 'Descubre las últimas tendencias en moda moderna'
    }
  }

  return (
    <section className="product-catalog">
      <div className="catalog-header">
        <h2>{getSectionTitle()}</h2>
        <p>{getSectionDescription()}</p>
        {localSelectedCategory === 'ofertas' && (
          <div className="sale-badge">
            <span>🔥 Hasta 30% de descuento</span>
          </div>
        )}
      </div>

      <div className="category-filters">
        <button 
          className={localSelectedCategory === 'all' ? 'active' : ''}
          onClick={() => handleCategoryChange('all')}
        >
          Todo
        </button>
        <button 
          className={localSelectedCategory === 'mujer' ? 'active' : ''}
          onClick={() => handleCategoryChange('mujer')}
        >
          Mujer
        </button>
        <button 
          className={localSelectedCategory === 'hombre' ? 'active' : ''}
          onClick={() => handleCategoryChange('hombre')}
        >
          Hombre
        </button>
        <button 
          className={localSelectedCategory === 'accesorios' ? 'active' : ''}
          onClick={() => handleCategoryChange('accesorios')}
        >
          Accesorios
        </button>
        <button 
          className={localSelectedCategory === 'ofertas' ? 'active' : ''}
          onClick={() => handleCategoryChange('ofertas')}
        >
          Ofertas
        </button>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <div className="no-products">
            <h3>No hay productos disponibles</h3>
            <p>Próximamente tendremos más productos en esta categoría.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductCatalog