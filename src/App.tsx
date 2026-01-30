import { useState } from 'react'
import items from './data/cards.json'
import './App.css'

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)

  function moveCard(forward: boolean) {
    const targetIndex = currentIndex + (forward ? 1 : -1)

    if (targetIndex < 0 || targetIndex >= items.length) return 
    setCurrentIndex(targetIndex)
    setShowAnswer(false)
  }

  return (
    <>
      <main>
        <h1>Flash Cards</h1>

        <div className='progress'>
          <div className='progress-fill' style={{ width: ((currentIndex + 1) / items.length) * 100 + '%' }}></div>
        </div>

        <div className='card'>
          <div className='card-container'>
            <p className={showAnswer ? 'answer' : 'question'}>{showAnswer ? items[currentIndex].answer : items[currentIndex].question}</p>
          </div>

          <div className='controls'>
            <button className='control-move' onClick={() => moveCard(false)}> &lt;&lt; </button>
            <button onClick={() => setShowAnswer(!showAnswer)}>{showAnswer ? 'Hide Answer' : 'Show Answer'}</button>
            <button className='control-move' onClick={() => moveCard(true)}> &gt;&gt; </button>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
