import './DrawButton.css';

interface DrawButtonProps {
  onDraw: () => void;
  onNextGroup: () => void;
  onReset: () => void;
  isDrawing: boolean;
  isComplete: boolean;
  hasNextGroup: boolean;
  isExecutingDraw: boolean;
  disabled: boolean;
}

/**
 * 抽签按钮组件
 */
export function DrawButton({ 
  onDraw, 
  onNextGroup, 
  onReset, 
  isDrawing, 
  isComplete, 
  hasNextGroup,
  isExecutingDraw,
  disabled 
}: DrawButtonProps) {
  return (
    <div className="draw-button-container">
      {!isDrawing && !isComplete && (
        <button
          className="draw-button"
          onClick={onDraw}
          disabled={disabled}
        >
          <span className="button-content">
            <span className="button-icon">✨</span>
            <span className="button-text">开始抽签</span>
          </span>
          <span className="button-glow"></span>
        </button>
      )}
      
      {isDrawing && !isComplete && hasNextGroup && !isExecutingDraw && (
        <button
          className="draw-button next-group"
          onClick={onNextGroup}
          disabled={isExecutingDraw}
        >
          <span className="button-content">
            <span className="button-icon">➡️</span>
            <span className="button-text">下一组</span>
          </span>
          <span className="button-glow"></span>
        </button>
      )}
      
      {isExecutingDraw && (
        <div className="drawing-indicator-text">
          <span className="button-icon">🎲</span>
          <span className="button-text">抽签中...</span>
        </div>
      )}
      
      {(isComplete || isDrawing) && (
        <button className="reset-button" onClick={onReset} disabled={isExecutingDraw}>
          <span className="button-icon">🔄</span>
          <span className="button-text">重置</span>
        </button>
      )}
    </div>
  );
}
