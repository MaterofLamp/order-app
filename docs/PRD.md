# 커피 주문 앱

## 1. 프로젝트 개요

### 1.1 프로젝트명
커피 주문 앱

### 1.2 프로젝트 목적
사용자가 커피 메뉴를 주문하고, 관리자가 주문을 관리할 수 있는 간단한 풀스택 웹 앱

### 1.3 개발 범위
- 주문하기 화면 (메뉴 선택 및 장바구니 기능)
- 관리자 화면 (재고 관리 및 주문 상태 관리)
- 데이터를 생성/조회/수정/삭제할 수 있는 기능

## 2. 기술 스택
- 프런트엔드: HTML, CSS, 리액트, 자바스크립트
- 백엔드: Node.js, Express
- 데이터베이스: PostgreSQL

## 3. 주문하기 화면 상세 요구사항

### 3.1 화면 구성
- **헤더 영역**: 앱 로고(JUFE) 및 네비게이션 버튼
- **메뉴 목록 영역**: 상품 카드들이 가로로 배치
- **장바구니 영역**: 선택한 상품 목록 및 총 금액 표시

### 3.2 헤더 영역
- **앱 로고**: "JUFE" 텍스트를 녹색 테두리 사각형 안에 표시
- **네비게이션**: "주문하기"와 "관리자" 버튼
  - 현재 화면에 해당하는 버튼은 활성화 상태로 표시
  - 버튼 클릭 시 해당 화면으로 이동

### 3.3 메뉴 목록 영역
#### 3.3.1 상품 카드 구성
각 상품 카드는 다음 요소들을 포함:
- **상품 이미지**: 상품 사진 (플레이스홀더: X자 표시된 사각형)
- **상품명**: 예) "아메리카노(ICE)", "아메리카노(HOT)", "카페라떼"
- **가격**: 원화 단위로 표시 (예: "4,000원", "5,000원")
- **상품 설명**: "간단한 설명..." 텍스트
- **옵션 선택**:
  - "샷 추가 (+500원)": 체크박스 형태, 선택 시 500원 추가
  - "시럽 추가 (+0원)": 체크박스 형태, 선택 시 추가 비용 없음
- **담기 버튼**: 상품을 장바구니에 추가

#### 3.3.2 상품 데이터
- **아메리카노(ICE)**: 4,000원
- **아메리카노(HOT)**: 4,000원  
- **카페라떼**: 5,000원

### 3.4 장바구니 영역
#### 3.4.1 장바구니 표시
- 둥근 모서리의 회색 테두리로 구분된 영역
- 선택한 상품들의 목록 표시:
  - 상품명과 옵션 정보
  - 수량 (X 1, X 2 등)
  - 개별 가격 (옵션 포함)
- **총 금액**: 모든 상품의 합계를 굵은 글씨로 강조 표시

#### 3.4.2 가격 계산 로직
- 기본 상품 가격 + 옵션 추가 비용
- 예시:
  - 아메리카노(ICE) + 샷 추가: 4,000원 + 500원 = 4,500원
  - 아메리카노(HOT) 2개: 4,000원 × 2 = 8,000원
  - 총 금액: 4,500원 + 8,000원 = 12,500원

#### 3.4.3 주문하기 버튼
- 장바구니 하단에 위치
- 클릭 시 주문 완료 처리

### 3.5 사용자 인터랙션
1. **상품 선택**: 상품 카드에서 옵션 선택 후 "담기" 버튼 클릭
2. **장바구니 관리**: 선택한 상품들이 자동으로 장바구니에 추가
3. **가격 계산**: 옵션과 수량에 따른 가격이 실시간으로 계산되어 표시
4. **주문 완료**: "주문하기" 버튼으로 최종 주문 처리

### 3.6 UI/UX 요구사항
- **디자인**: 깔끔하고 미니멀한 디자인
- **색상**: 흰색 배경, 검은색 텍스트, 회색 테두리, 녹색 강조색
- **반응형**: 다양한 화면 크기에 대응
- **사용성**: 직관적인 인터페이스로 쉬운 주문 프로세스

## 4. 관리자 화면 상세 요구사항

### 4.1 화면 구성
- **헤더 영역**: 앱 로고(JUFE) 및 네비게이션 버튼
- **관리자 대시보드**: 주문 통계 요약
- **재고 현황**: 상품별 재고 수량 및 조정 기능
- **주문 현황**: 대기 중인 주문 목록 및 상태 관리

### 4.2 헤더 영역
- **앱 로고**: "JUFE" 텍스트를 녹색 테두리 사각형 안에 표시
- **네비게이션**: "주문하기"와 "관리자" 버튼
  - 현재 화면에 해당하는 버튼은 활성화 상태로 표시
  - 버튼 클릭 시 해당 화면으로 이동

### 4.3 관리자 대시보드
#### 4.3.1 대시보드 구성
- 연한 회색 테두리로 구분된 영역
- 제목: "관리자 대시보드"
- 주문 통계 표시:
  - **총 주문**: 전체 주문 수
  - **주문 접수**: 접수된 주문 수
  - **제조 중**: 현재 제조 중인 주문 수
  - **제조 완료**: 완료된 주문 수

#### 4.3.2 통계 데이터 예시
- 총 주문: 1건
- 주문 접수: 1건
- 제조 중: 0건
- 제조 완료: 0건

### 4.4 재고 현황
#### 4.4.1 재고 관리 영역
- 연한 회색 테두리로 구분된 영역
- 제목: "재고 현황"
- 상품별 재고 카드가 가로로 배치

#### 4.4.2 상품별 재고 카드
각 상품 카드는 다음 요소들을 포함:
- **상품명**: "아메리카노 (ICE)", "아메리카노 (HOT)", "카페라떼"
- **현재 재고**: "10개" 형태로 표시
- **재고 조정 버튼**:
  - **"+" 버튼**: 재고 증가
  - **"-" 버튼**: 재고 감소

#### 4.4.3 재고 관리 기능
- 실시간 재고 수량 표시
- +/- 버튼으로 재고 수량 조정
- 재고 변경 시 즉시 반영

### 4.5 주문 현황
#### 4.5.1 주문 목록 영역
- 연한 회색 테두리로 구분된 영역
- 제목: "주문 현황"
- 대기 중인 주문들의 목록 표시

#### 4.5.2 주문 정보 표시
각 주문은 다음 정보를 포함:
- **주문 시간**: "7월 31일 13:00" 형태
- **상품 정보**: "아메리카노(ICE) x 1"
- **주문 금액**: "4,000원"
- **주문 접수 버튼**: "주문 접수" 버튼

#### 4.5.3 주문 상태 관리
- **주문 접수**: 대기 중인 주문을 접수하여 제조 시작
- **상태 변경**: 주문 상태를 실시간으로 업데이트
- **주문 목록**: 시간순으로 정렬된 주문 목록

### 4.6 관리자 기능
#### 4.6.1 재고 관리
1. **재고 조회**: 현재 상품별 재고 수량 확인
2. **재고 조정**: +/- 버튼으로 재고 수량 변경
3. **재고 업데이트**: 변경사항 즉시 반영

#### 4.6.2 주문 관리
1. **주문 조회**: 대기 중인 주문 목록 확인
2. **주문 접수**: 주문을 접수하여 제조 시작
3. **상태 추적**: 주문 상태별 통계 확인

#### 4.6.3 대시보드 기능
1. **통계 표시**: 실시간 주문 통계 확인
2. **상태 모니터링**: 전체 주문 현황 파악
3. **업무 효율성**: 한눈에 보는 관리 정보

### 4.7 UI/UX 요구사항
- **디자인**: 깔끔하고 미니멀한 디자인
- **색상**: 흰색 배경, 검은색 텍스트, 회색 테두리, 녹색 강조색
- **구조**: 명확한 섹션 구분으로 정보 체계화
- **사용성**: 직관적인 관리 인터페이스
- **반응형**: 다양한 화면 크기에 대응

### 4.8 데이터 흐름
1. **주문 접수**: 주문하기 화면에서 주문 → 관리자 화면에 표시
2. **재고 관리**: 재고 조정 → 상품 재고 수량 업데이트
3. **상태 관리**: 주문 접수 → 제조 중 → 제조 완료
4. **통계 업데이트**: 상태 변경 시 대시보드 통계 자동 업데이트

## 5. 백엔드 개발 요구사항

### 5.1 데이터 모델 설계

#### 5.1.1 Menus 테이블
커피 메뉴 정보를 저장하는 테이블
- **id**: 메뉴 고유 ID (Primary Key)
- **name**: 메뉴 이름 (예: "아메리카노(ICE)", "카페라떼")
- **description**: 메뉴 설명
- **price**: 메뉴 가격 (정수, 원 단위)
- **image**: 메뉴 이미지 경로
- **stock**: 재고 수량 (정수)
- **created_at**: 생성 일시
- **updated_at**: 수정 일시

#### 5.1.2 Options 테이블
메뉴 옵션 정보를 저장하는 테이블
- **id**: 옵션 고유 ID (Primary Key)
- **name**: 옵션 이름 (예: "샷 추가", "시럽 추가")
- **price**: 옵션 가격 (정수, 원 단위)
- **menu_id**: 연결된 메뉴 ID (Foreign Key)
- **created_at**: 생성 일시
- **updated_at**: 수정 일시

#### 5.1.3 Orders 테이블
주문 정보를 저장하는 테이블
- **id**: 주문 고유 ID (Primary Key)
- **order_time**: 주문 일시
- **order_items**: 주문 내용 (JSON 형태)
  - 메뉴 ID, 수량, 선택된 옵션들
- **total_amount**: 총 주문 금액
- **status**: 주문 상태 ("received", "inProgress", "completed")
- **created_at**: 생성 일시
- **updated_at**: 수정 일시

### 5.2 데이터 스키마를 위한 사용자 흐름

#### 5.2.1 메뉴 표시 흐름
1. **데이터베이스 조회**: Menus 테이블에서 모든 메뉴 정보 조회
2. **프런트엔드 전달**: 메뉴 정보를 JSON 형태로 프런트엔드에 전달
3. **화면 표시**: 주문하기 화면에 메뉴 카드로 표시
4. **재고 표시**: 관리자 화면에 재고 수량 표시

#### 5.2.2 주문 처리 흐름
1. **장바구니 구성**: 사용자가 메뉴 선택 및 옵션 선택
2. **주문 데이터 생성**: 주문 정보를 Orders 테이블에 저장
3. **재고 차감**: 주문된 메뉴의 재고 수량 자동 차감
4. **주문 상태 설정**: 기본 상태를 "received"로 설정

#### 5.2.3 주문 관리 흐름
1. **주문 조회**: Orders 테이블에서 주문 정보 조회
2. **상태 변경**: 관리자가 주문 상태 변경
   - "received" → "inProgress" → "completed"
3. **통계 업데이트**: 상태별 주문 통계 실시간 업데이트

### 5.3 API 설계

#### 5.3.1 메뉴 관련 API
- **GET /api/menus**: 모든 메뉴 목록 조회
  - 응답: 메뉴 ID, 이름, 설명, 가격, 이미지, 재고 수량
- **GET /api/menus/:id**: 특정 메뉴 상세 정보 조회
- **PUT /api/menus/:id/stock**: 메뉴 재고 수량 수정

#### 5.3.2 옵션 관련 API
- **GET /api/options**: 모든 옵션 목록 조회
- **GET /api/options/menu/:menuId**: 특정 메뉴의 옵션 목록 조회

#### 5.3.3 주문 관련 API
- **POST /api/orders**: 새 주문 생성
  - 요청: 주문 내용, 총 금액
  - 응답: 생성된 주문 ID
- **GET /api/orders**: 모든 주문 목록 조회
- **GET /api/orders/:id**: 특정 주문 상세 정보 조회
- **PUT /api/orders/:id/status**: 주문 상태 변경
- **GET /api/orders/stats**: 주문 통계 조회

#### 5.3.4 관리자 관련 API
- **GET /api/admin/dashboard**: 관리자 대시보드 데이터 조회
- **GET /api/admin/inventory**: 재고 현황 조회
- **PUT /api/admin/inventory/:menuId**: 재고 수량 수정

### 5.4 데이터베이스 스키마 (PostgreSQL)

```sql
-- Menus 테이블
CREATE TABLE menus (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price INTEGER NOT NULL,
    image VARCHAR(255),
    stock INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Options 테이블
CREATE TABLE options (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price INTEGER DEFAULT 0,
    menu_id INTEGER REFERENCES menus(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders 테이블
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    order_items JSONB NOT NULL,
    total_amount INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'received',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 인덱스 생성
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_order_time ON orders(order_time);
CREATE INDEX idx_options_menu_id ON options(menu_id);
```

### 5.5 API 엔드포인트 상세

#### 5.5.1 메뉴 API
```
GET /api/menus
- 모든 메뉴 목록 조회
- 응답: { menus: [{ id, name, description, price, image, stock }] }

GET /api/menus/:id
- 특정 메뉴 상세 정보 조회
- 응답: { id, name, description, price, image, stock, options }

PUT /api/menus/:id/stock
- 메뉴 재고 수량 수정
- 요청: { stock: number }
- 응답: { success: boolean, message: string }
```

#### 5.5.2 주문 API
```
POST /api/orders
- 새 주문 생성
- 요청: { items: [{ menuId, quantity, options }], totalAmount }
- 응답: { orderId, success: boolean }

GET /api/orders
- 모든 주문 목록 조회
- 응답: { orders: [{ id, orderTime, items, totalAmount, status }] }

PUT /api/orders/:id/status
- 주문 상태 변경
- 요청: { status: "received" | "inProgress" | "completed" }
- 응답: { success: boolean }
```

#### 5.5.3 관리자 API
```
GET /api/admin/dashboard
- 관리자 대시보드 통계 조회
- 응답: { totalOrders, receivedOrders, inProgressOrders, completedOrders }

GET /api/admin/inventory
- 재고 현황 조회
- 응답: { menus: [{ id, name, stock, status }] }
```

### 5.6 에러 처리 및 응답 형식

#### 5.6.1 표준 응답 형식
```json
{
  "success": true,
  "data": {},
  "message": "성공적으로 처리되었습니다.",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### 5.6.2 에러 응답 형식
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "유효하지 않은 데이터입니다.",
    "details": {}
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## 6. 기본 사항
- 프런트엔드와 벡엔드를 따로 개발
- 기본적인 웹 기술만 사용
- 학습 목적이므로 사용자 인증이나 결제 기능은 제외
- 메뉴는 커피 메뉴만 있음
- RESTful API 설계 원칙 준수
- 데이터베이스 트랜잭션 처리
- 에러 핸들링 및 로깅 구현