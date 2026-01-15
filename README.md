# QuickPay - KakaoPay Checkout Demo

개인 포트폴리오용 미니 커머스 데모입니다. PG사를 단순 연동만 하는 대신 **기초부터 직접 구현**해보며 KakaoPay `ready/approve` 흐름을 학습했습니다.

## Highlights

- KakaoPay ready/approve API 연동 (서버 라우트)
- 상품 목록/상세 + 바로결제 UX
- App Router 기반 클라이언트/서버 분리
- Mock catalog + 메모리 기반 pending store

## 핵심 기술 (Core Tech)

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Server Routes (KakaoPay API 프록시)

## 프로젝트 구조

```
app/
  api/payments/kakaopay/       # ready/approve server routes
  (customer)/products/         # 제품 페이지 (App Router)
src/
  area/user/pages/products/    # UI 페이지 + 결제 버튼
  server/catalog/              # mock catalog
  server/payments/             # pending store (메모리)
```

## 핵심 코드/함수

- `app/api/payments/kakaopay/ready/route.ts`
  - `computeOrder()` 주문 합계/아이템명 계산
  - `POST()` KakaoPay ready 호출 + tid 저장
- `app/api/payments/kakaopay/approve/route.ts`
  - `POST()` KakaoPay approve 호출 + pending 정리
- `src/server/payments/kakaopay-memory.ts`
  - `savePending()`, `getPending()`, `deletePending()`
- `src/area/user/pages/products/_components/KakaoPayBuyNowButton.tsx`
  - 바로결제 트리거

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Environment Variables

`.env.local`에만 보관하세요 (커밋 금지):

```
APP_URL=http://localhost:3000
KAKAOPAY_CID=your_cid
KAKAOPAY_SECRET_KEY=your_secret_key
```

## KakaoPay Flow

1. 상품 상세에서 "카카오페이로 바로결제"
2. `/api/payments/kakaopay/ready` → tid + redirect url
3. KakaoPay 결제 진행
4. `/api/payments/kakaopay/approve` 최종 승인

## Demo

- Live Demo: (추가 예정)
- Test Product: `p-001`, `p-002`

## About

- 목표: PG사 연동을 기초부터 이해하고 직접 구현
- 포지션: Frontend / Fullstack 지향
- 연락: (추가 예정)

## Troubleshooting

- `Invalid environment variables` → `.env.local` 값 확인 후 재시작
- `API 호출값 중 유효하지 않은 값` → 카카오 콘솔에 도메인 등록 필요
- `internal server error!` → 카카오 측 오류 가능, 잠시 후 재시도

## Notes

- 데모용으로 pending 데이터는 메모리에 저장됩니다.
- 실제 서비스에서는 DB 저장/재고 처리/주문 상태 업데이트가 필요합니다.

## License

Private portfolio use.
