import { useState } from 'react'
import OrderScreen from './components/OrderScreen'
import AdminScreen from './components/AdminScreen'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('order')

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span>JUFE</span>
        </div>
        <nav className="navigation">
          <button 
            className={currentScreen === 'order' ? 'nav-button active' : 'nav-button'}
            onClick={() => setCurrentScreen('order')}
          >
            주문하기
          </button>
          <button 
            className={currentScreen === 'admin' ? 'nav-button active' : 'nav-button'}
            onClick={() => setCurrentScreen('admin')}
          >
            관리자
          </button>
        </nav>
      </header>
      
      <main className="main-content">
        {currentScreen === 'order' ? (
          <OrderScreen />
        ) : (
          <AdminScreen />
        )}
      </main>
    </div>
  )
}

export default App
