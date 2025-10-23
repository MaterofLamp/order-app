// 서버 설정 파일
module.exports = {
  // 서버 설정
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // CORS 설정
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true
  },
  
  // API 설정
  api: {
    prefix: '/api',
    version: 'v1'
  },
  
  // 데이터베이스 설정 (향후 추가 예정)
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    name: process.env.DB_NAME || 'coffee_order_app',
    user: process.env.DB_USER || 'your_username',
    password: process.env.DB_PASSWORD || 'your_password'
  }
};
