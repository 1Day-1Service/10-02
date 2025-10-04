# 🎨 색상 팔레트 생성기

> 이미지에서 자동으로 주요 색상을 추출하여 팔레트를 생성하는 웹 서비스

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)](https://tailwindcss.com/)

**1일 1서비스 프로젝트 #2** | 2025-10-02

![스크린샷](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Color+Palette+Generator)

## ✨ 주요 기능

- 🖼️ **이미지 업로드**: 드래그 앤 드롭 또는 클릭으로 간편하게 업로드
- 🎨 **자동 색상 추출**: node-vibrant를 사용한 스마트한 색상 분석
- 📋 **원클릭 복사**: HEX 코드를 클릭 한 번으로 복사
- 💾 **다양한 내보내기**: JSON, CSS Variables, PNG 이미지로 내보내기
- 📱 **반응형 디자인**: 모바일부터 데스크톱까지 완벽 지원

## 🛠 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom Shadcn UI
- **Color Extraction**: Canvas API (자체 구현)
- **File Upload**: react-dropzone

## 🚀 시작하기

### 설치

\`\`\`bash
npm install
\`\`\`

### 개발 서버 실행

\`\`\`bash
npm run dev
\`\`\`

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

\`\`\`bash
npm run build
npm start
\`\`\`

## 📖 사용 방법

1. **이미지 업로드**
   - 이미지를 드래그 앤 드롭하거나 클릭하여 업로드
   - 지원 형식: PNG, JPG, WEBP (최대 5MB)

2. **색상 확인**
   - 자동으로 추출된 5-8개의 주요 색상 확인
   - HEX, RGB 값과 이미지 내 비율 표시

3. **색상 복사**
   - 개별 색상 카드를 클릭하면 HEX 코드 복사
   - 호버 시 복사 아이콘 표시

4. **내보내기**
   - **전체 색상 복사**: 모든 HEX 코드를 한 번에 복사
   - **JSON**: 구조화된 JSON 파일로 다운로드
   - **CSS**: CSS Variables 형식으로 다운로드
   - **이미지**: 팔레트를 PNG 이미지로 저장

## 📁 프로젝트 구조

\`\`\`
2025-10-02-color-palette-generator/
├── app/
│   ├── layout.tsx              # 루트 레이아웃
│   ├── page.tsx                # 메인 페이지
│   └── globals.css             # 글로벌 스타일
├── components/
│   ├── palette/
│   │   ├── image-uploader.tsx  # 이미지 업로드
│   │   ├── color-card.tsx      # 색상 카드
│   │   ├── palette-grid.tsx    # 팔레트 그리드
│   │   └── export-menu.tsx     # 내보내기 메뉴
│   └── ui/                     # Shadcn UI 컴포넌트
├── lib/
│   ├── color-extractor.ts      # 색상 추출 로직
│   ├── color-converter.ts      # 색상 변환 유틸
│   ├── palette-exporter.ts     # 내보내기 기능
│   └── utils.ts                # 공통 유틸리티
└── types/
    └── palette.ts              # 타입 정의
\`\`\`

## 🎯 핵심 기능 상세

### 색상 추출 알고리즘

Canvas API를 사용한 자체 구현:
- 이미지를 Canvas에 그리고 픽셀 데이터 분석
- Color quantization (색상 양자화) 기법 사용
- 투명, 너무 어둡거나 밝은 색상 필터링
- 인기도 기반 정렬 및 상위 8개 색상 추출
- 각 색상의 비율 계산

### 내보내기 형식

**JSON 예시:**
\`\`\`json
{
  "palette": [
    {
      "hex": "#FF5733",
      "rgb": "rgb(255, 87, 51)",
      "percentage": 23.5
    }
  ],
  "generatedAt": "2025-10-02T..."
}
\`\`\`

**CSS Variables 예시:**
\`\`\`css
:root {
  --color-1: #FF5733;
  --color-1-rgb: 255, 87, 51;
  --color-2: #33FF57;
  --color-2-rgb: 51, 255, 87;
}
\`\`\`

## 🎨 디자인 특징

- **깔끔한 UI**: 화이트 베이스의 모던한 디자인
- **직관적인 UX**: 드래그 앤 드롭, 원클릭 복사
- **부드러운 애니메이션**: 호버 효과와 전환 애니메이션
- **접근성**: 색상 대비와 키보드 내비게이션 고려

## 📝 개발 노트

**개발 일자**: 2025-10-02  
**프로젝트**: 1일 1서비스 #2  
**개발 시간**: 약 2.5시간

### 주요 고려사항

1. **성능 최적화**: 큰 이미지 처리 시 클라이언트 사이드에서만 처리
2. **UX 개선**: 로딩 상태, 에러 핸들링, 성공 피드백
3. **코드 품질**: TypeScript 엄격 모드, 재사용 가능한 컴포넌트

## 🐛 알려진 이슈

현재 알려진 이슈는 없습니다.

## 🚀 향후 개선 계획

- [ ] 색상 개수 조정 기능
- [ ] 색상 정렬 옵션 (명도, 채도, 색상순)
- [ ] 최근 팔레트 히스토리 (localStorage)
- [ ] 다크모드 지원
- [ ] 샘플 이미지 제공

## 📄 라이선스

MIT License

---

Made with ❤️ for designers and developers

