import './DrawButton.css';

interface DrawButtonProps {
  onDraw: () => void;
  onReset: () => void;
  isDrawing: boolean;
  isComplete: boolean;
  disabled: boolean;
}

/**
 * 抽签按钮组件
 */
export function DrawButton({ onDraw, onReset, isDrawing, isComplete, disabled }: DrawButtonProps) {
  return (
    <div className="draw-button-container">
      <button
        className={`draw-button ${isDrawing ? 'drawing' : ''}`}
        onClick={onDraw}
        disabled={disabled || isDrawing}
      >
        <span className="button-content">
          {isDrawing ? (
            <>
              <span className="button-icon">🎲</span>
              <span className="button-text">抽签中...</span>
            </>
          ) : (
            <>
              <span className="button-icon">✨</span>
              <span className="button-text">开始抽签</span>
            </>
          )}
        </span>
        <span className="button-glow"></span>
      </button>
      
      {(isComplete || isDrawing) && (
        <button className="reset-button" onClick={onReset} disabled={isDrawing}>
          <span className="button-icon">🔄</span>
          <span className="button-text">重置</span>
        </button>
      )}
    </div>
  );
}
