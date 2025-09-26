import { useState, useEffect, useCallback } from 'react'

const SPEED_LEVELS = {
  1: { name: '느리게', multiplier: 0.5 },
  2: { name: '보통', multiplier: 1.0 },
  3: { name: '빠르게', multiplier: 1.5 },
  4: { name: '매우빠르게', multiplier: 2.0 }
}

const useAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(false)
  const [speed, setSpeed] = useState(2) // 기본값: 보통

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev)
  }, [])

  const startAnimation = useCallback(() => {
    setIsAnimating(true)
  }, [])

  const stopAnimation = useCallback(() => {
    setIsAnimating(false)
  }, [])

  const setAnimationSpeed = useCallback((speedLevel) => {
    if (speedLevel >= 1 && speedLevel <= 4) {
      setSpeed(speedLevel)
    }
  }, [])

  // 키보드 이벤트 처리
  useEffect(() => {
    const handleKeyPress = (event) => {
      // Space/Enter: 애니메이션 토글
      if (event.code === 'Space' || event.key === ' ') {
        event.preventDefault()
        toggleAnimation()
      }
      if (event.key === 'Enter') {
        event.preventDefault()
        toggleAnimation()
      }

      // ESC: 정지
      if (event.key === 'Escape') {
        event.preventDefault()
        stopAnimation()
      }

      // 1-4: 속도 조절
      if (['1', '2', '3', '4'].includes(event.key)) {
        event.preventDefault()
        const speedLevel = parseInt(event.key)
        setAnimationSpeed(speedLevel)
      }
    }

    document.addEventListener('keydown', handleKeyPress)

    return () => {
      document.removeEventListener('keydown', handleKeyPress)
    }
  }, [toggleAnimation, stopAnimation, setAnimationSpeed])

  // 자동 재생 기능 (10초 후 자동 시작)
  useEffect(() => {
    const autoStartTimer = setTimeout(() => {
      if (!isAnimating) {
        setIsAnimating(true)
      }
    }, 10000)

    return () => clearTimeout(autoStartTimer)
  }, [isAnimating])

  return {
    isAnimating,
    speed,
    speedName: SPEED_LEVELS[speed].name,
    speedMultiplier: SPEED_LEVELS[speed].multiplier,
    toggleAnimation,
    startAnimation,
    stopAnimation,
    setAnimationSpeed,
    SPEED_LEVELS
  }
}

export default useAnimation