# 🎨 색상 팔레트 생성기 (Color Palette Generator)

**날짜**: 2025-10-02  
**난이도**: 🟢 Easy  
**예상 소요시간**: 2-3시간

---

## 📌 서비스 개요

이미지를 업로드하면 자동으로 주요 색상을 추출하여 팔레트를 생성하는 웹 서비스입니다.  
디자이너와 개발자들이 이미지에서 영감을 받아 색상 팔레트를 쉽게 추출하고 활용할 수 있습니다.

---

## 🎯 핵심 기능 (MVP 범위)

### ✅ 필수 기능 (MVP)
1. **이미지 업로드**
   - 드래그 앤 드롭 지원
   - 파일 선택 버튼
   - 지원 형식: JPG, PNG, WEBP
   - 최대 파일 크기: 5MB

2. **색상 추출**
   - 이미지에서 주요 색상 5-8개 자동 추출
   - Canvas API + color-thief 또는 직접 구현
   - RGB, HEX 값 표시

3. **팔레트 표시**
   - 추출된 색상을 카드 형태로 표시
   - 각 색상별 HEX, RGB 값 표시
   - 색상 비율(%) 표시

4. **복사 기능**
   - 개별 색상 HEX 코드 클릭으로 복사
   - 전체 팔레트 한 번에 복사 (JSON, CSS Variables)
   - 복사 완료 토스트 알림

5. **내보내기**
   - PNG 이미지로 팔레트 다운로드
   - JSON 파일로 색상 데이터 내보내기
   - CSS Variables 형식으로 내보내기

### 🔮 추가 기능 (시간 여유시)
- 색상 개수 조정 (3-10개)
- 색상 정렬 옵션 (명도, 채도, 색상순)
- 샘플 이미지 제공
- 최근 생성한 팔레트 히스토리 (localStorage)
- 다크모드 지원

---

## 🛠 기술 스택

### Core
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI

### Libraries
- **색상 추출**: `node-vibrant` 또는 `colorthief` (또는 Canvas API로 직접 구현)
- **파일 업로드**: `react-dropzone`
- **클립보드**: `clipboard-polyfill` 또는 Web API
- **이미지 처리**: Canvas API
- **토스트**: Shadcn Toast
- **아이콘**: lucide-react

---

## 📁 프로젝트 구조

```
2025-10-02-color-palette-generator/
├── app/
│   ├── layout.tsx              # Root Layout
│   ├── page.tsx                # Main Page
│   ├── globals.css             # Global Styles
│   └── api/
│       └── extract-colors/     # 색상 추출 API (선택사항)
│           └── route.ts
├── components/
│   ├── palette/
│   │   ├── image-uploader.tsx    # 이미지 업로드 영역
│   │   ├── color-card.tsx        # 개별 색상 카드
│   │   ├── palette-grid.tsx      # 팔레트 그리드
│   │   ├── export-menu.tsx       # 내보내기 메뉴
│   │   └── color-info.tsx        # 색상 정보 표시
│   └── ui/                       # Shadcn UI Components
│       ├── button.tsx
│       ├── card.tsx
│       ├── toast.tsx
│       ├── dropdown-menu.tsx
│       └── ...
├── lib/
│   ├── color-extractor.ts      # 색상 추출 로직
│   ├── color-converter.ts      # RGB ↔ HEX 변환
│   ├── palette-exporter.ts     # 팔레트 내보내기
│   └── utils.ts                # 유틸리티
├── types/
│   └── palette.ts              # 타입 정의
├── public/
│   └── sample-images/          # 샘플 이미지
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── PLAN.md
```

---

## 📦 타입 정의

```typescript
// types/palette.ts

export interface Color {
  id: string;
  hex: string;
  rgb: {
    r: number;
    g: number;
    b: number;
  };
  population?: number; // 이미지 내 해당 색상 픽셀 비율
  percentage?: number;
}

export interface Palette {
  id: string;
  colors: Color[];
  imageUrl: string;
  createdAt: Date;
  name?: string;
}

export interface ExportFormat {
  type: 'json' | 'css' | 'image';
  data: string | Blob;
}
```

---

## 🎨 UI/UX 디자인 컨셉

### 레이아웃
- **헤더**: 서비스 타이틀 + 다크모드 토글
- **메인 영역**:
  - 좌측(50%): 이미지 업로드 & 미리보기
  - 우측(50%): 추출된 팔레트 표시
- **반응형**: 모바일에서는 세로 스택

### 색상 팔레트
```
현재 프로젝트 디렉토리 구조를 보니 2025-10-01-logo-generator가 있네요.
비슷한 스타일로 깔끔하고 모던한 디자인을 유지하겠습니다.
```

- Primary: Blue 계열 (Shadcn 기본)
- Background: White / Gray-50
- 카드: White with Shadow
- Accent: 추출된 색상들

---

## ✅ 개발 단계별 체크리스트

### Phase 1: 프로젝트 셋업 (15분)
- [ ] Next.js 프로젝트 생성
- [ ] 필요한 패키지 설치
- [ ] Shadcn UI 컴포넌트 설치
- [ ] 기본 레이아웃 구성
- [ ] 타입 정의 작성

### Phase 2: 이미지 업로드 (30분)
- [ ] ImageUploader 컴포넌트 생성
- [ ] 드래그 앤 드롭 구현
- [ ] 파일 선택 기능
- [ ] 이미지 미리보기
- [ ] 파일 유효성 검사

### Phase 3: 색상 추출 (45분)
- [ ] 색상 추출 라이브러리 통합
- [ ] Canvas API를 통한 이미지 처리
- [ ] RGB → HEX 변환 함수
- [ ] 색상 비율 계산
- [ ] Color 인터페이스 구현

### Phase 4: 팔레트 표시 (30분)
- [ ] ColorCard 컴포넌트
- [ ] PaletteGrid 컴포넌트
- [ ] 색상 정보 표시 (HEX, RGB, %)
- [ ] 반응형 그리드 레이아웃

### Phase 5: 복사 기능 (20분)
- [ ] 개별 색상 복사 (HEX)
- [ ] 전체 팔레트 복사 (JSON)
- [ ] CSS Variables 복사
- [ ] 복사 완료 토스트

### Phase 6: 내보내기 (30분)
- [ ] PNG 이미지 내보내기
- [ ] JSON 파일 내보내기
- [ ] CSS Variables 내보내기
- [ ] 다운로드 트리거

### Phase 7: 마무리 (15분)
- [ ] 스타일 최종 점검
- [ ] 반응형 테스트
- [ ] 에러 처리
- [ ] README 작성

---

## 🚀 MVP 완성 기준

1. ✅ 이미지 업로드 (드래그 앤 드롭 또는 파일 선택)
2. ✅ 5-8개 색상 자동 추출
3. ✅ HEX, RGB 값 표시
4. ✅ 개별 색상 HEX 코드 복사
5. ✅ PNG 이미지로 팔레트 다운로드
6. ✅ 반응형 디자인
7. ✅ 에러 처리 및 로딩 상태

---

## 📝 참고사항

### 색상 추출 알고리즘
1. **node-vibrant**: 가장 인기 있고 안정적
2. **colorthief**: 가볍고 빠름
3. **직접 구현**: Canvas로 픽셀 데이터 읽고 K-means clustering

### 내보내기 형식 예시

**JSON:**
```json
{
  "colors": [
    { "hex": "#FF5733", "rgb": "rgb(255, 87, 51)" },
    { "hex": "#33FF57", "rgb": "rgb(51, 255, 87)" }
  ]
}
```

**CSS Variables:**
```css
:root {
  --color-1: #FF5733;
  --color-2: #33FF57;
  /* ... */
}
```

---

## 💡 개발 팁

1. **색상 추출 최적화**: 큰 이미지는 리사이즈하여 처리 속도 향상
2. **UX**: 업로드 중 로딩 스피너, 추출 완료 시 애니메이션
3. **접근성**: 색상 대비 확인, 키보드 내비게이션
4. **성능**: 이미지는 클라이언트 사이드에서만 처리 (서버 부하 없음)

---

**준비 완료! 확인 후 3단계(개발 시작)로 넘어가주세요!** ✨

