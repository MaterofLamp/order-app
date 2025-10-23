import { useState } from 'react'
import ProductCard from './ProductCard'
import Cart from './Cart'
import americanoIce from '../assets/americano-ice.svg'
import americanoHot from '../assets/americano-hot.svg'
import cafeLatte from '../assets/cafe-latte.svg'
import './OrderScreen.css'

const OrderScreen = () => {
  const [cart, setCart] = useState([])

  // 커피 메뉴 데이터
  const products = [
    {
      id: 1,
      name: '아메리카노(ICE)',
      price: 4000,
      description: '깔끔하고 시원한 아이스 아메리카노',
      image: americanoIce
    },
    {
      id: 2,
      name: '아메리카노(HOT)',
      price: 4000,
      description: '따뜻하고 진한 핫 아메리카노',
      image: americanoHot
    },
    {
      id: 3,
      name: '카페라떼',
      price: 5000,
      description: '부드럽고 달콤한 카페라떼',
      image: cafeLatte
    }
  ]

  // 옵션 데이터
  const options = [
    { id: 'shot', name: '샷 추가', price: 500 },
    { id: 'syrup', name: '시럽 추가', price: 0 }
  ]

  // 장바구니에 상품 추가
  const addToCart = (product, selectedOptions) => {
    setCart(prevCart => {
      // 옵션 ID들을 정렬하여 비교 키 생성
      const optionsKey = selectedOptions.map(opt => opt.id).sort().join(',')
      
      // 같은 상품과 옵션을 가진 아이템이 있는지 확인
      const existingItemIndex = prevCart.findIndex(item => {
        const itemOptionsKey = item.options.map(opt => opt.id).sort().join(',')
        return item.product.id === product.id && itemOptionsKey === optionsKey
      })
      
      if (existingItemIndex !== -1) {
        // 기존 아이템의 수량을 1 증가
        const updatedCart = [...prevCart]
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + 1
        }
        return updatedCart
      } else {
        // 새로운 아이템 추가
        const cartItem = {
          id: `${product.id}-${optionsKey}-${Date.now()}`, // 고유 ID 생성
          product: product,
          options: selectedOptions,
          quantity: 1
        }
        return [...prevCart, cartItem]
      }
    })
  }

  // 장바구니에서 상품 제거
  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId))
  }

  // 수량 변경
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId)
      return
    }
    
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  // 총 금액 계산
  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const optionsPrice = item.options.reduce((sum, option) => sum + option.price, 0)
      const itemTotal = (item.product.price + optionsPrice) * item.quantity
      return total + itemTotal
    }, 0)
  }

  // 주문하기 버튼 클릭
  const handleOrder = () => {
    if (cart.length === 0) {
      alert('장바구니가 비어있습니다.')
      return
    }

    // 주문 데이터 생성
    const orderData = {
      items: cart,
      total: calculateTotal()
    }

    // 관리자 화면으로 주문 전달
    if (window.addOrderToAdmin) {
      window.addOrderToAdmin(orderData)
      setCart([]) // 장바구니 비우기
      alert('주문이 접수되었습니다!')
    } else {
      alert('관리자 화면이 준비되지 않았습니다.')
    }
  }

  return (
    <div className="order-screen">
      <div className="menu-section">
        <h2>메뉴</h2>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              options={options}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </div>
      
      <Cart
        cart={cart}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
        total={calculateTotal()}
        onOrder={handleOrder}
      />
    </div>
  )
}

export default OrderScreen
