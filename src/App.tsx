import { useState } from 'react'
import './App.css'
import Template3 from './Template3'

function App() {
  const [count, setCount] = useState(0)
  const [values, setValues] = useState([0, 0, 0])

  const startRoulette = () => {
    let num = 0;

    const timer = setInterval(() => {
      setValues([
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
      ]);

      num++;

      if (num === 5) {
        clearInterval(timer);
      }
    }, 200);
  };

  function startCount(count: number) {
    return count + 1;
  };

  const startCount2 = (count: number) => count + 1;

  return (
    <>
      {/* ここで Template3 を表示 */}
      <Template3 />
      <h1>Vite + React</h1>
      <div className="card">

        {/* updater関数を直接渡す */}
        <button onClick={() => setCount(startCount)}>
          count is {count}
        </button>

        {/* インラインupdater */}
        <button onClick={() => setCount(prev => prev + 1)}>
          count is {count}
        </button>

        {/* updater関数をarrorで定義 */}
        <button onClick={() => setCount(startCount2)}>
          count is {count}
        </button>

        {/* 明示的に書いた形 */}
        <button onClick={() => setCount(prev => startCount(prev))}>
          count is {count}
        </button>


        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>

        <button onClick={startRoulette}>
          {values[0]} {values[1]} {values[2]}
        </button>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
