import { useState } from 'react'

const AnimationControls = ({ isAnimating, onToggle, speed, speedName, onSpeedChange, SPEED_LEVELS }) => {
  const [buttonText, setButtonText] = useState('시작하기')

  const handleToggle = () => {
    onToggle()
    setButtonText(isAnimating ? '시작하기' : '멈추기')
  }

  const handleSpeedChange = (speedLevel) => {
    onSpeedChange(speedLevel)
  }

  return (
    <div className="controls-container">
      <button
        className={`control-btn ${isAnimating ? 'stop' : 'start'}`}
        onClick={handleToggle}
        aria-label={isAnimating ? '애니메이션 멈추기' : '애니메이션 시작하기'}
      >
        <span className="btn-icon">
          {isAnimating ? '⏸️' : '▶️'}
        </span>
        <span className="btn-text">
          {isAnimating ? '멈추기' : '춤추게 하기'}
        </span>
      </button>

      <div className="speed-controls">
        <h3 className="speed-title">춤 속도 조절</h3>
        <div className="speed-buttons">
          {Object.entries(SPEED_LEVELS).map(([level, info]) => (
            <button
              key={level}
              className={`speed-btn ${speed == level ? 'active' : ''}`}
              onClick={() => handleSpeedChange(parseInt(level))}
              aria-label={`속도 ${info.name}으로 설정`}
            >
              <span className="speed-number">{level}</span>
              <span className="speed-name">{info.name}</span>
            </button>
          ))}
        </div>
        <div className="current-speed">
          현재 속도: <strong>{speedName}</strong>
        </div>
      </div>

      <div className="status-indicator">
        <div className={`status-light ${isAnimating ? 'active' : 'inactive'}`}></div>
        <span className="status-text">
          {isAnimating ? `고양이가 ${speedName} 춤을 추고 있어요!` : '고양이가 쉬고 있어요'}
        </span>
      </div>

      <div className="instructions">
        <p>🐱 버튼을 클릭하여 고양이의 춤을 제어하세요!</p>
        <div className="keyboard-shortcuts">
          <h4>⌨️ 키보드 단축키</h4>
          <div className="shortcut-list">
            <div><kbd>Space</kbd> / <kbd>Enter</kbd> : 시작/정지</div>
            <div><kbd>ESC</kbd> : 정지</div>
            <div><kbd>1</kbd> ~ <kbd>4</kbd> : 속도 조절</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnimationControls