import { useState, useEffect } from 'react'
import Dashboard from './Dashboard'
import Inventory from './Inventory'
import Orders from './Orders'
import './AdminScreen.css'

const AdminScreen = () => {
  // 주문 상태 관리
  const [orders, setOrders] = useState([])
  
  // 재고 상태 관리
  const [inventory, setInventory] = useState({
    1: { name: '아메리카노(ICE)', stock: 10 },
    2: { name: '아메리카노(HOT)', stock: 10 },
    3: { name: '카페라떼', stock: 10 }
  })

  // 주문 통계 계산
  const getOrderStats = () => {
    const total = orders.length
    const received = orders.filter(order => order.status === 'received').length
    const inProgress = orders.filter(order => order.status === 'inProgress').length
    const completed = orders.filter(order => order.status === 'completed').length
    
    return { total, received, inProgress, completed }
  }

  // 재고 상태 계산
  const getInventoryStatus = (stock) => {
    if (stock === 0) return { status: '품절', color: '#f44336' }
    if (stock < 5) return { status: '주의', color: '#ff9800' }
    return { status: '정상', color: '#4caf50' }
  }

  // 재고 조정
  const updateInventory = (productId, change) => {
    setInventory(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        stock: Math.max(0, prev[productId].stock + change)
      }
    }))
  }

  // 주문 상태 변경
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId 
          ? { ...order, status: newStatus }
          : order
      )
    )
  }

  // 주문 삭제
  const removeOrder = (orderId) => {
    setOrders(prev => prev.filter(order => order.id !== orderId))
  }

  // 주문 접수 (주문하기 화면에서 호출될 함수)
  const addOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      status: 'received',
      timestamp: new Date()
    }
    setOrders(prev => [...prev, newOrder])
  }

  // 전역 함수로 주문 접수 함수 등록 (실제로는 Context나 상태 관리 라이브러리 사용)
  useEffect(() => {
    window.addOrderToAdmin = addOrder
    return () => {
      delete window.addOrderToAdmin
    }
  }, [])

  const stats = getOrderStats()

  return (
    <div className="admin-screen">
      <Dashboard stats={stats} />
      <Inventory 
        inventory={inventory}
        getInventoryStatus={getInventoryStatus}
        updateInventory={updateInventory}
      />
      <Orders 
        orders={orders}
        updateOrderStatus={updateOrderStatus}
        removeOrder={removeOrder}
      />
    </div>
  )
}

export default AdminScreen
