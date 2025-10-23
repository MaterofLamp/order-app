const express = require('express');
const cors = require('cors');
const { pool, testConnection, initializeDatabase, seedDatabase, closeDatabase } = require('./database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// 미들웨어 설정
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 기본 라우트
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '커피 주문 앱 서버가 실행 중입니다.',
    timestamp: new Date().toISOString()
  });
});

// API 라우트
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '서버가 정상적으로 작동 중입니다.',
    timestamp: new Date().toISOString()
  });
});

// 메뉴 관련 라우트
app.get('/api/menus', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM menus ORDER BY id');
    res.json({
      success: true,
      data: { menus: result.rows },
      message: '메뉴 목록을 성공적으로 조회했습니다.',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('메뉴 조회 에러:', err);
    res.status(500).json({
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: '메뉴 조회 중 오류가 발생했습니다.',
        details: {}
      },
      timestamp: new Date().toISOString()
    });
  }
});

// 옵션 관련 라우트
app.get('/api/options', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM options ORDER BY id');
    res.json({
      success: true,
      data: { options: result.rows },
      message: '옵션 목록을 성공적으로 조회했습니다.',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('옵션 조회 에러:', err);
    res.status(500).json({
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: '옵션 조회 중 오류가 발생했습니다.',
        details: {}
      },
      timestamp: new Date().toISOString()
    });
  }
});

// 주문 관련 라우트
app.post('/api/orders', async (req, res) => {
  const { items, totalAmount } = req.body;
  
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: '주문 항목이 필요합니다.',
        details: {}
      },
      timestamp: new Date().toISOString()
    });
  }

  if (!totalAmount || totalAmount <= 0) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: '유효한 총 금액이 필요합니다.',
        details: {}
      },
      timestamp: new Date().toISOString()
    });
  }

  try {
    const result = await pool.query(
      'INSERT INTO orders (order_items, total_amount, status) VALUES ($1, $2, $3) RETURNING id',
      [JSON.stringify(items), totalAmount, 'received']
    );

    // 재고 차감
    for (const item of items) {
      await pool.query(
        'UPDATE menus SET stock = stock - $1 WHERE id = $2',
        [item.quantity, item.product.id]
      );
    }

    res.status(201).json({
      success: true,
      data: { orderId: result.rows[0].id },
      message: '주문이 성공적으로 생성되었습니다.',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('주문 생성 에러:', err);
    res.status(500).json({
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: '주문 생성 중 오류가 발생했습니다.',
        details: {}
      },
      timestamp: new Date().toISOString()
    });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json({
      success: true,
      data: { orders: result.rows },
      message: '주문 목록을 성공적으로 조회했습니다.',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('주문 조회 에러:', err);
    res.status(500).json({
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: '주문 조회 중 오류가 발생했습니다.',
        details: {}
      },
      timestamp: new Date().toISOString()
    });
  }
});

app.put('/api/orders/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['received', 'inProgress', 'completed'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: '유효하지 않은 주문 상태입니다.',
        details: { validStatuses }
      },
      timestamp: new Date().toISOString()
    });
  }

  try {
    const result = await pool.query(
      'UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: '주문을 찾을 수 없습니다.',
          details: {}
        },
        timestamp: new Date().toISOString()
      });
    }

    res.json({
      success: true,
      data: { order: result.rows[0] },
      message: '주문 상태가 성공적으로 변경되었습니다.',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('주문 상태 변경 에러:', err);
    res.status(500).json({
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: '주문 상태 변경 중 오류가 발생했습니다.',
        details: {}
      },
      timestamp: new Date().toISOString()
    });
  }
});

// 관리자 관련 라우트
app.get('/api/admin/dashboard', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total_orders,
        COUNT(CASE WHEN status = 'received' THEN 1 END) as received_orders,
        COUNT(CASE WHEN status = 'inProgress' THEN 1 END) as in_progress_orders,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_orders
      FROM orders
    `);

    const stats = result.rows[0];
    res.json({
      success: true,
      data: {
        totalOrders: parseInt(stats.total_orders),
        receivedOrders: parseInt(stats.received_orders),
        inProgressOrders: parseInt(stats.in_progress_orders),
        completedOrders: parseInt(stats.completed_orders)
      },
      message: '관리자 대시보드 데이터를 성공적으로 조회했습니다.',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('대시보드 조회 에러:', err);
    res.status(500).json({
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: '대시보드 데이터 조회 중 오류가 발생했습니다.',
        details: {}
      },
      timestamp: new Date().toISOString()
    });
  }
});

// 404 에러 핸들러
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: '요청한 리소스를 찾을 수 없습니다.',
      details: { path: req.originalUrl }
    },
    timestamp: new Date().toISOString()
  });
});

// 에러 핸들러
app.use((err, req, res, next) => {
  console.error('서버 에러:', err);
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: '서버 내부 오류가 발생했습니다.',
      details: {}
    },
    timestamp: new Date().toISOString()
  });
});

// 서버 시작
const startServer = async () => {
  try {
    // 데이터베이스 연결 테스트
    const isConnected = await testConnection();
    if (!isConnected) {
      console.error('❌ 데이터베이스 연결에 실패했습니다. 서버를 종료합니다.');
      process.exit(1);
    }

    // 데이터베이스 초기화
    await initializeDatabase();
    await seedDatabase();

    // 서버 시작
    app.listen(PORT, () => {
      console.log(`🚀 서버가 포트 ${PORT}에서 실행 중입니다.`);
      console.log(`📱 API 엔드포인트: http://localhost:${PORT}/api`);
      console.log(`🏥 헬스 체크: http://localhost:${PORT}/api/health`);
    });
  } catch (err) {
    console.error('❌ 서버 시작 실패:', err);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 서버를 종료합니다...');
  await closeDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 서버를 종료합니다...');
  await closeDatabase();
  process.exit(0);
});

startServer();
