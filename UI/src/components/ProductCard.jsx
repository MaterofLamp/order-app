import { useState } from 'react'
import './ProductCard.css'

const ProductCard = ({ product, options, onAddToCart }) => {
  const [selectedOptions, setSelectedOptions] = useState([])

  // 옵션 선택/해제
  const toggleOption = (option) => {
    setSelectedOptions(prev => {
      const isSelected = prev.some(opt => opt.id === option.id)
      if (isSelected) {
        return prev.filter(opt => opt.id !== option.id)
      } else {
        return [...prev, option]
      }
    })
  }

  // 담기 버튼 클릭
  const handleAddToCart = () => {
    onAddToCart(product, selectedOptions)
    setSelectedOptions([]) // 옵션 초기화
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-img"
        />
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{product.price.toLocaleString()}원</p>
        <p className="product-description">{product.description}</p>
        
        <div className="options">
          {options.map(option => (
            <label key={option.id} className="option-item">
              <input
                type="checkbox"
                checked={selectedOptions.some(opt => opt.id === option.id)}
                onChange={() => toggleOption(option)}
              />
              <span className="option-text">
                {option.name} {option.price > 0 ? `(+${option.price.toLocaleString()}원)` : '(+0원)'}
              </span>
            </label>
          ))}
        </div>
        
        <button 
          className="add-to-cart-btn"
          onClick={handleAddToCart}
        >
          담기
        </button>
      </div>
    </div>
  )
}

export default ProductCard
