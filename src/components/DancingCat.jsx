import { useState, useEffect } from 'react'
import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

const DancingCat = ({ isAnimating, speedMultiplier }) => {
  const [animationClass, setAnimationClass] = useState('')

  useEffect(() => {
    if (isAnimating) {
      setAnimationClass('dancing')
    } else {
      setAnimationClass('')
    }
  }, [isAnimating])

  const animationStyle = {
    '--speed-multiplier': speedMultiplier
  }

  return (
    <div className="cat-container">
      <div className={`cat ${animationClass}`} style={animationStyle}>
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
        />
        {isAnimating && (
          <div className="sparkles">
            <span className="sparkle sparkle-1">✨</span>
            <span className="sparkle sparkle-2">💫</span>
            <span className="sparkle sparkle-3">⭐</span>
            <span className="sparkle sparkle-4">🌟</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default DancingCat