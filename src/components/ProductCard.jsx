import './ProductCard.css'

function ProductCard({ product, onAddToCart }) {
  const handleAddToCart = () => {
    onAddToCart(product)
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {product.isOnSale && (
          <div className="sale-badge">
            <span>OFERTA</span>
          </div>
        )}
        <div className="product-overlay">
          <button className="quick-view-btn">Vista Rápida</button>
        </div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">
          {product.isOnSale && product.originalPrice ? (
            <div className="price-container">
              <span className="original-price">${product.originalPrice}</span>
              <span className="sale-price">${product.price}</span>
            </div>
          ) : (
            <span className="current-price">${product.price}</span>
          )}
        </div>
        
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          Agregar al Carrito
        </button>
      </div>
    </div>
  )
}

export default ProductCard