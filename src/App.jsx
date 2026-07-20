import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { checkServerHealth } from './services/api'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    checkServerHealth()
      .then((data) => {
        console.log('✅ 백엔드 서버 연결 성공!', data)
      })
      .catch((err) => {
        console.error('❌ 백엔드 서버 연결 실패:', err.message)
      })
  }, [])

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>SpeakKorean 프론트엔드</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          개발자 도구(F12) 콘솔을 확인하기
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App