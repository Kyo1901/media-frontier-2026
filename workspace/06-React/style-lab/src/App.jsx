import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
      <>
          <ol>
            {/* 슬라이드 9장의 코드를 복붙 */}
              <li className="rounded border border-gray-200 bg-white p-4">
                  <span className="mr-1.5 rounded bg-[#1f5065] px-2 text-sm text-white">
                      경제
                  </span>
                  <a className="text-lg font-semibold">
                      환율 정책 발표에 업계 촉각
                  </a>
              </li>
          </ol>
      </>
  );
}

export default App
