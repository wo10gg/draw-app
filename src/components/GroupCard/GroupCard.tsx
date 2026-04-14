import { TeamGroup } from '../../types';
import { TeamBadge } from '../TeamBadge/TeamBadge';
import './GroupCard.css';

interface GroupCardProps {
  group: TeamGroup;
  isCurrentlyDrawing: boolean;
  animationDelay: number;
}

/**
 * 分组卡片组件
 */
export function GroupCard({ group, isCurrentlyDrawing, animationDelay }: GroupCardProps) {
  const hasSelectedTeams = group.selectedTeams.length > 0;

  return (
    <div 
      className={`group-card ${isCurrentlyDrawing ? 'drawing' : ''} ${hasSelectedTeams ? 'completed' : ''}`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="group-header">
        <h3 className="group-title">第 {group.groupId} 组</h3>
        {hasSelectedTeams && (
          <span className="selected-count">
            抽中 {group.selectedTeams.length} 支
          </span>
        )}
      </div>
      
      <div className="group-teams">
        {group.teams.map((team, index) => (
          <TeamBadge
            key={team.id}
            id={team.id}
            isSelected={team.isSelected}
            isDrawing={isCurrentlyDrawing && team.isSelected}
          />
        ))}
      </div>

      {hasSelectedTeams && (
        <div className="selected-teams">
          <span className="selected-label">🎯 答辩代表：</span>
          <span className="selected-ids">
            {group.selectedTeams.map(t => t.id).join('、')}
          </span>
        </div>
      )}

      {isCurrentlyDrawing && (
        <div className="drawing-indicator">
          <span className="drawing-dot"></span>
          <span>抽签中...</span>
        </div>
      )}
    </div>
  );
}
