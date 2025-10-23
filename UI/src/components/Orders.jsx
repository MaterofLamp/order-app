import './Orders.css'

const Orders = ({ orders, updateOrderStatus, removeOrder }) => {
  const formatDate = (date) => {
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${month}월 ${day}일 ${hours}:${minutes}`
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'received': return '주문 접수'
      case 'inProgress': return '제조 중'
      case 'completed': return '제조 완료'
      default: return '알 수 없음'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'received': return '#2196f3'
      case 'inProgress': return '#ff9800'
      case 'completed': return '#4caf50'
      default: return '#666'
    }
  }

  const handleStatusChange = (orderId, currentStatus) => {
    let newStatus
    switch (currentStatus) {
      case 'received':
        newStatus = 'inProgress'
        break
      case 'inProgress':
        newStatus = 'completed'
        break
      case 'completed':
        removeOrder(orderId)
        return
      default:
        return
    }
    updateOrderStatus(orderId, newStatus)
  }

  return (
    <div className="orders">
      <h3>주문 현황</h3>
      {orders.length === 0 ? (
        <p className="no-orders">접수된 주문이 없습니다.</p>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-item">
              <div className="order-info">
                <div className="order-time">
                  {formatDate(order.timestamp)}
                </div>
                <div className="order-details">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item-detail">
                      {item.product.name}
                      {item.options.length > 0 && (
                        <span className="order-options">
                          ({item.options.map(opt => opt.name).join(', ')})
                        </span>
                      )}
                      <span className="order-quantity"> x {item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  {order.total.toLocaleString()}원
                </div>
              </div>
              <div className="order-actions">
                <button 
                  className="status-btn"
                  style={{ backgroundColor: getStatusColor(order.status) }}
                  onClick={() => handleStatusChange(order.id, order.status)}
                >
                  {getStatusText(order.status)}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders
