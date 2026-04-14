import { useState, useCallback } from 'react';
import { TeamGroup } from '../types';
import { generateTeams, distributeTeams, selectTeamsFromGroup } from '../utils/draw';

/**
 * 抽签逻辑自定义Hook
 */
export function useDraw() {
  const [teamCount, setTeamCount] = useState<number>(12);
  const [groupCount, setGroupCount] = useState<number>(4);
  const [drawCount, setDrawCount] = useState<number>(2);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [groups, setGroups] = useState<TeamGroup[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [currentDrawingGroup, setCurrentDrawingGroup] = useState<number>(0);

  /**
   * 校验参数是否有效
   */
  const validateParams = useCallback((): boolean => {
    if (teamCount < 1 || teamCount > 100) {
      setError('队伍数量应在1-100之间');
      return false;
    }
    if (groupCount < 1 || groupCount > 20) {
      setError('分组数量应在1-20之间');
      return false;
    }
    if (drawCount < 1 || drawCount > 10) {
      setError('每组抽签数量应在1-10之间');
      return false;
    }
    if (teamCount < groupCount * drawCount) {
      setError(`队伍数量不足！需要至少 ${groupCount * drawCount} 支队伍，当前只有 ${teamCount} 支`);
      return false;
    }
    setError(null);
    return true;
  }, [teamCount, groupCount, drawCount]);

  /**
   * 执行抽签
   */
  const startDraw = useCallback(async () => {
    if (!validateParams()) return;

    setIsDrawing(true);
    setIsComplete(false);
    setCurrentDrawingGroup(0);

    const teams = generateTeams(teamCount);
    const distributedGroups = distributeTeams(teams, groupCount);

    setGroups(distributedGroups);

    for (let i = 0; i < groupCount; i++) {
      setCurrentDrawingGroup(i + 1);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setGroups(prev => {
        const newGroups = [...prev];
        newGroups[i] = selectTeamsFromGroup(newGroups[i], drawCount);
        return newGroups;
      });
    }

    setIsDrawing(false);
    setIsComplete(true);
    setCurrentDrawingGroup(0);
  }, [teamCount, groupCount, drawCount, validateParams]);

  /**
   * 重置抽签
   */
  const reset = useCallback(() => {
    setGroups([]);
    setIsDrawing(false);
    setIsComplete(false);
    setError(null);
    setCurrentDrawingGroup(0);
  }, []);

  return {
    teamCount,
    setTeamCount,
    groupCount,
    setGroupCount,
    drawCount,
    setDrawCount,
    isDrawing,
    isComplete,
    groups,
    error,
    currentDrawingGroup,
    startDraw,
    reset
  };
}
