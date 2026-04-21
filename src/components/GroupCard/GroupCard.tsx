import { useState } from 'react';
import { TeamGroup } from '../../types';
import { TeamBadge } from '../TeamBadge/TeamBadge';
import './GroupCard.css';

interface GroupCardProps {
  group: TeamGroup;
  isCurrentlyDrawing: boolean;
  isDrawing: boolean;
  animationDelay: number;
  onDrawCountChange: (groupId: string, count: number) => void;
  onDraw: (groupId: string) => void;
}

/**
 * 分组卡片组件
 */
export function GroupCard({ group, isCurrentlyDrawing, isDrawing, animationDelay, onDrawCountChange, onDraw }: GroupCardProps) {
  const hasSelectedTeams = group.selectedTeams.length > 0;
  const [inputValue, setInputValue] = useState<string>(String(group.drawCount));
  const canDraw = !hasSelectedTeams && !isDrawing && !isCurrentlyDrawing;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (value === '') {
      return;
    }
    
    const numValue = parseInt(value);
    if (!isNaN(numValue)) {
      const clampedValue = Math.min(Math.max(1, numValue), group.teams.length);
      onDrawCountChange(group.groupId, clampedValue);
      if (clampedValue !== numValue) {
        setInputValue(String(clampedValue));
      }
    }
  };

  const handleBlur = () => {
    if (inputValue === '') {
      const defaultValue = 1;
      setInputValue(String(defaultValue));
      onDrawCountChange(group.groupId, defaultValue);
    }
  };

  const handleDrawClick = () => {
    if (canDraw) {
      onDraw(group.groupId);
    }
  };

  return (
    <div
      className={`group-card ${isCurrentlyDrawing ? 'drawing' : ''} ${hasSelectedTeams ? 'completed' : ''}`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="group-header">
        <h3 className="group-title">第 {group.groupId} 组</h3>
        {hasSelectedTeams ? (
          <span className="selected-count">
            抽中 {group.selectedTeams.length} 支
          </span>
        ) : (
          <div className="draw-count-input-wrapper">
            <span className="draw-count-label">抽取:</span>
            <input
              type="text"
              inputMode="numeric"
              className="draw-count-input"
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleBlur}
              disabled={isDrawing || isCurrentlyDrawing}
              placeholder="1"
            />
            <span className="draw-count-unit">支</span>
          </div>
        )}
      </div>

      <div className="group-teams">
        {group.teams.map((team) => (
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

      {!hasSelectedTeams && (
        <button 
          className={`draw-button ${canDraw ? '' : 'disabled'} ${isCurrentlyDrawing ? 'drawing' : ''}`}
          onClick={handleDrawClick}
          disabled={!canDraw}
        >
          {isCurrentlyDrawing ? (
            <>
              <span className="btn-dot"></span>
              抽签中...
            </>
          ) : (
            '🎲 开始抽取'
          )}
        </button>
      )}

      {isCurrentlyDrawing && (
        <div className="drawing-indicator">
          <span className="drawing-dot"></span>
          <span>正在抽取...</span>
        </div>
      )}
    </div>
  );
}
