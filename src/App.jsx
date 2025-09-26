import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import useAnimation from './hooks/useAnimation'
import './App.css'

function App() {
  const {
    isAnimating,
    speed,
    speedName,
    speedMultiplier,
    toggleAnimation,
    setAnimationSpeed,
    SPEED_LEVELS
  } = useAnimation()

  return (
    <div className="app">
      <header className="app-header">
        <h1>Dancing Cat Animation</h1>
        <p>고양이가 춤을 춥니다! 🐱💃</p>
      </header>

      <main className="app-main">
        <DancingCat isAnimating={isAnimating} speedMultiplier={speedMultiplier} />
        <AnimationControls
          isAnimating={isAnimating}
          speed={speed}
          speedName={speedName}
          onToggle={toggleAnimation}
          onSpeedChange={setAnimationSpeed}
          SPEED_LEVELS={SPEED_LEVELS}
        />
      </main>
    </div>
  )
}

export default App
