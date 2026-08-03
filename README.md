# Korean Language Learning Frontend

한국어 학습 서비스의 프론트엔드 프로젝트입니다.  
React와 Vite를 기반으로 구성되어 있습니다.

## Tech Stack

- React 19
- Vite 8
- React Router 8
- JavaScript
- CSS
- ESLint

## Requirements

- Node.js 22.22.0 이상

현재 사용 중인 React Router 8의 실행 요구사항에 따라 Node.js 22.22.0 이상이 필요.

## Project Structure

```text
src/
├── assets/
│   ├── icons/
│   └── images/
├── components/
│   ├── Header.jsx
│   └── Sidebar.jsx
├── layouts/
│   └── MainLayout.jsx
├── pages/
│   ├── Login/
│   ├── Signup/
│   ├── Home/
│   ├── Learning/
│   ├── WordLearning/
│   ├── SentenceLearning/
│   ├── CultureLearning/
│   ├── Game/
│   └── NotFound/
├── router/
│   ├── actions.js
│   └── router.jsx
├── App.jsx
├── index.css
└── main.jsx
```

- `assets`: 이미지와 아이콘
- `components`: 여러 화면에서 사용하는 공통 컴포넌트
- `layouts`: 페이지 공통 레이아웃
- `pages`: 페이지 단위 컴포넌트
- `router`: 라우트와 라우트 action 설정

## Import Paths (경로 안꼬이게!)

`@`는 `src` 디렉터리를 가리킵니다. 다른 폴더의 모듈은 `@/` 절대경로로 가져옵니다.

```jsx
import Header from '@/components/Header.jsx';
import Home from '@/pages/Home/Home.jsx';
```

같은 폴더에 있는 파일은 상대경로를 사용합니다.

```jsx
import './Login.css';
import { loginAction } from './actions.js';
```

### Team Convention (필수!)

- 다른 폴더의 모듈은 `@/` 절대경로를 사용.
- 같은 폴더의 파일은 `./` 상대경로를 사용합니다.
- `../../../` 형태의 깊은 상대경로는 사용하지 않습니다.
- 별칭은 `@` 하나만 사용합니다.
- 파일명과 import 경로의 대소문자를 정확히 맞춥니다.
