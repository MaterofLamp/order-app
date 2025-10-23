import './Inventory.css'

const Inventory = ({ inventory, getInventoryStatus, updateInventory }) => {
  return (
    <div className="inventory">
      <h3>재고 현황</h3>
      <div className="inventory-grid">
        {Object.entries(inventory).map(([productId, product]) => {
          const statusInfo = getInventoryStatus(product.stock)
          return (
            <div key={productId} className="inventory-item">
              <div className="product-name">{product.name}</div>
              <div className="stock-info">
                <span className="stock-count">{product.stock}개</span>
                <span 
                  className="stock-status"
                  style={{ color: statusInfo.color }}
                >
                  {statusInfo.status}
                </span>
              </div>
              <div className="stock-controls">
                <button 
                  className="stock-btn decrease"
                  onClick={() => updateInventory(parseInt(productId), -1)}
                  disabled={product.stock <= 0}
                >
                  -
                </button>
                <button 
                  className="stock-btn increase"
                  onClick={() => updateInventory(parseInt(productId), 1)}
                >
                  +
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Inventory
