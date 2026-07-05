## 🚀 핵심 매커니즘 (Core Mechanism)
1. **이중 체크 (Dual Verification)**: `MediaPipe Face Mesh`를 통한 실시간 입모양 분석 + `STT(Speech-to-Text)` 기반의 음성 인식을 결합한 정밀 피드백
2. **맞춤형 피드백 (Tailored Feedback)**: `OpenAI`를 활용하여 학습자의 모국어 발음 특성을 고려한 맞춤형 교정 가이드 제공
3. **성장 리포트 (Growth Report)**: `Recharts` 시각화를 통해 기간별 발음 개선도를 한눈에 파악할 수 있는 대시보드 제공

---

## 📂 프로젝트 구조 (Project Structure)
팀 공통으로 제안된 React + Vite 뼈대 구조입니다.
* `src/components/pronunciation/`: 웹캠 스트림 및 오디오 녹음 컴포넌트
* `src/pages/`: 각 기능별 메인 페이지 (Home, Study, Stats 등)
* `src/hooks/`: MediaPipe 및 API 통신 관리를 위한 커스텀 훅

---

## 👥 프론트엔드 역할 분담 (R&D)
* **A파트**: Core AI & Media 기능 개발 (MediaPipe 연동, 오디오 녹음, 백엔드 API 통신)
* **B파트**: UI/UX Dashboard & 시각화 개발 (메인 페이지 퍼블리싱, Recharts 그래프 구현, 전역 상태 관리)

---
