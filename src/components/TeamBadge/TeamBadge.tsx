import './TeamBadge.css';

interface TeamBadgeProps {
  id: string;
  isSelected: boolean;
  isDrawing: boolean;
}

/**
 * 队伍编号徽章组件
 */
export function TeamBadge({ id, isSelected, isDrawing }: TeamBadgeProps) {
  return (
    <div className={`team-badge ${isSelected ? 'selected' : ''} ${isDrawing ? 'drawing' : ''}`}>
      <span className="team-id">{id}</span>
      {isSelected && <span className="selected-star">⭐</span>}
    </div>
  );
}
