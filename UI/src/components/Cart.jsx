import './Cart.css'

const Cart = ({ cart, onRemoveItem, onUpdateQuantity, total, onOrder }) => {

  // 장바구니 아이템 표시
  const renderCartItem = (item) => {
    const optionsText = item.options.length > 0 
      ? ` (${item.options.map(opt => opt.name).join(', ')})`
      : ''
    
    const itemPrice = item.product.price + item.options.reduce((sum, opt) => sum + opt.price, 0)
    const totalPrice = itemPrice * item.quantity

    return (
      <div key={item.id} className="cart-item">
        <div className="item-info">
          <span className="item-name">
            {item.product.name}{optionsText}
          </span>
        </div>
        <div className="item-details">
          <div className="item-price-info">
            <span className="unit-price">{itemPrice.toLocaleString()}원</span>
            <span className="item-quantity">X {item.quantity}</span>
          </div>
          <div className="item-total-price">
            {totalPrice.toLocaleString()}원
          </div>
        </div>
        <div className="item-controls">
          <button 
            className="quantity-btn"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          >
            -
          </button>
          <span className="quantity">{item.quantity}</span>
          <button 
            className="quantity-btn"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          >
            +
          </button>
          <button 
            className="remove-btn"
            onClick={() => onRemoveItem(item.id)}
          >
            삭제
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <h3>장바구니</h3>
      
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>장바구니가 비어있습니다.</p>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-section">
            <div className="cart-items">
              {cart.map(renderCartItem)}
            </div>
          </div>
          
          <div className="cart-summary-section">
            <div className="cart-total">
              <div className="total-amount">
                총 금액 <strong>{total.toLocaleString()}원</strong>
              </div>
            </div>
            
            <button 
              className="order-btn"
              onClick={onOrder}
            >
              주문하기
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
