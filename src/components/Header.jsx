import './Header.css'

function Header({ cartItemsCount, onCartClick, currentSection, onSectionChange }) {
  const handleSectionClick = (section) => {
    onSectionChange(section)
    // Smooth scroll to catalog section
    const catalogSection = document.querySelector('.product-catalog')
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => handleSectionClick('all')} style={{ cursor: 'pointer' }}>
          <h1>ELEGANZA</h1>
          <span className="tagline">Modern Fashion</span>
        </div>
        
        <nav className="nav">
          <a 
            href="#home" 
            className={currentSection === 'all' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              handleSectionClick('all')
            }}
          >
            Inicio
          </a>
          <a 
            href="#women" 
            className={currentSection === 'mujer' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              handleSectionClick('mujer')
            }}
          >
            Mujer
          </a>
          <a 
            href="#men" 
            className={currentSection === 'hombre' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              handleSectionClick('hombre')
            }}
          >
            Hombre
          </a>
          <a 
            href="#accessories" 
            className={currentSection === 'accesorios' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              handleSectionClick('accesorios')
            }}
          >
            Accesorios
          </a>
          <a 
            href="#sale" 
            className={currentSection === 'ofertas' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              handleSectionClick('ofertas')
            }}
          >
            Ofertas
          </a>
        </nav>
        
        <div className="header-actions">
          <button className="search-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="21 21l-4.35-4.35"/>
            </svg>
          </button>
          
          <button className="account-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </button>
          
          <button className="cart-btn" onClick={onCartClick}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z"/>
              <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z"/>
              <path d="M1 1H5L7.68 14.39A2 2 0 0 0 9.65 16H19.4A2 2 0 0 0 21.36 14.39L23 6H6"/>
            </svg>
            {cartItemsCount > 0 && (
              <span className="cart-count">{cartItemsCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header