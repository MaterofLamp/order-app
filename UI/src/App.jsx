import { useState } from 'react'
import OrderScreen from './components/OrderScreen'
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
          <div className="admin-screen">
            <h2>관리자 화면</h2>
            <p>관리자 화면이 여기에 구현됩니다.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
