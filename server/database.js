const { Pool } = require('pg');
require('dotenv').config();

// 데이터베이스 연결 설정
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'coffee_order_app',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  max: 20, // 최대 연결 수
  idleTimeoutMillis: 30000, // 유휴 연결 타임아웃
  connectionTimeoutMillis: 2000, // 연결 타임아웃
});

// 데이터베이스 연결 테스트
const testConnection = async () => {
  try {
    const client = await pool.connect();
    console.log('✅ PostgreSQL 데이터베이스 연결 성공');
    client.release();
    return true;
  } catch (err) {
    console.error('❌ PostgreSQL 데이터베이스 연결 실패:', err.message);
    return false;
  }
};

// 데이터베이스 초기화 (테이블 생성)
const initializeDatabase = async () => {
  try {
    const client = await pool.connect();
    
    // Menus 테이블 생성
    await client.query(`
      CREATE TABLE IF NOT EXISTS menus (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        price INTEGER NOT NULL,
        image VARCHAR(255),
        stock INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Options 테이블 생성
    await client.query(`
      CREATE TABLE IF NOT EXISTS options (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        price INTEGER DEFAULT 0,
        menu_id INTEGER REFERENCES menus(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Orders 테이블 생성
    await client.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        order_items JSONB NOT NULL,
        total_amount INTEGER NOT NULL,
        status VARCHAR(20) DEFAULT 'received',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 인덱스 생성
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)
    `);
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_orders_order_time ON orders(order_time)
    `);
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_options_menu_id ON options(menu_id)
    `);

    console.log('✅ 데이터베이스 테이블 생성 완료');
    client.release();
    return true;
  } catch (err) {
    console.error('❌ 데이터베이스 초기화 실패:', err.message);
    return false;
  }
};

// 초기 데이터 삽입
const seedDatabase = async () => {
  try {
    const client = await pool.connect();
    
    // 메뉴 데이터 확인
    const menuCount = await client.query('SELECT COUNT(*) FROM menus');
    if (parseInt(menuCount.rows[0].count) === 0) {
      // 메뉴 데이터 삽입
      await client.query(`
        INSERT INTO menus (name, description, price, image, stock) VALUES
        ('아메리카노(ICE)', '깔끔하고 시원한 아이스 아메리카노', 4000, '/images/americano-ice.svg', 10),
        ('아메리카노(HOT)', '따뜻하고 진한 핫 아메리카노', 4000, '/images/americano-hot.svg', 10),
        ('카페라떼', '부드럽고 달콤한 카페라떼', 5000, '/images/cafe-latte.svg', 10)
      `);

      // 옵션 데이터 삽입
      await client.query(`
        INSERT INTO options (name, price, menu_id) VALUES
        ('샷 추가', 500, NULL),
        ('시럽 추가', 0, NULL)
      `);

      console.log('✅ 초기 데이터 삽입 완료');
    }
    
    client.release();
    return true;
  } catch (err) {
    console.error('❌ 초기 데이터 삽입 실패:', err.message);
    return false;
  }
};

// 데이터베이스 연결 종료
const closeDatabase = async () => {
  try {
    await pool.end();
    console.log('✅ 데이터베이스 연결 종료');
  } catch (err) {
    console.error('❌ 데이터베이스 연결 종료 실패:', err.message);
  }
};

module.exports = {
  pool,
  testConnection,
  initializeDatabase,
  seedDatabase,
  closeDatabase
};
