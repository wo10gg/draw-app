import { useState, useCallback } from 'react';
import { TeamGroup, ImportData } from '../types';
import { selectTeamsFromGroup } from '../utils/draw';

/**
 * 按分组编号将队伍分组，并设置默认抽签数量
 */
function groupTeamsByGroupId(teams: { id: string; groupId: string; isSelected: boolean }[], groupIds: string[], defaultDrawCount: number): TeamGroup[] {
  return groupIds.map(gid => {
    const groupTeams = teams.filter(t => t.groupId === gid);
    return {
      groupId: gid,
      teams: groupTeams,
      selectedTeams: [],
      drawCount: defaultDrawCount
    };
  });
}

/**
 * 抽签逻辑自定义Hook - 基于导入表格数据
 */
export function useDraw() {
  const [defaultDrawCount, setDefaultDrawCount] = useState<number>(2);
  const [importedData, setImportedData] = useState<ImportData | null>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [groups, setGroups] = useState<TeamGroup[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [currentDrawingGroup, setCurrentDrawingGroup] = useState<string>('');

  /**
   * 处理文件导入
   */
  const handleImport = useCallback((data: ImportData) => {
    setImportedData(data);
    const distributedGroups = groupTeamsByGroupId(data.teams, data.groupIds, defaultDrawCount);
    setGroups(distributedGroups);
    setIsComplete(false);
    setError(null);
  }, [defaultDrawCount]);

  /**
   * 更新指定组的抽签数量
   */
  const updateGroupDrawCount = useCallback((groupId: string, count: number) => {
    setGroups(prev => prev.map(g => 
      g.groupId === groupId ? { ...g, drawCount: Math.max(1, count) } : g
    ));
  }, []);

  /**
   * 设置所有组的抽签数量
   */
  const setAllDrawCounts = useCallback((count: number) => {
    setDefaultDrawCount(count);
    setGroups(prev => prev.map(g => ({ ...g, drawCount: Math.max(1, count) })));
  }, []);

  /**
   * 校验单个分组是否可以抽签
   */
  const validateGroup = useCallback((groupId: string): boolean => {
    if (!importedData) {
      setError('请先导入队伍数据表格');
      return false;
    }
    const group = groups.find(g => g.groupId === groupId);
    if (!group) {
      setError(`找不到第${groupId}组`);
      return false;
    }
    const teamCount = group.teams.length;
    if (group.drawCount < 1) {
      setError(`第${group.groupId}组抽签数量至少为1`);
      return false;
    }
    if (teamCount < group.drawCount) {
      setError(`第${group.groupId}组只有 ${teamCount} 支队伍，不足 ${group.drawCount} 支，无法抽签`);
      return false;
    }
    if (group.selectedTeams.length > 0) {
      setError(`第${group.groupId}组已经抽过签了`);
      return false;
    }
    setError(null);
    return true;
  }, [importedData, groups]);

  /**
   * 校验所有分组是否都已完成抽签
   */
  const checkAllComplete = useCallback((): boolean => {
    return groups.length > 0 && groups.every(g => g.selectedTeams.length > 0);
  }, [groups]);

  /**
   * 抽取指定的分组
   */
  const drawGroup = useCallback(async (groupId: string) => {
    if (!validateGroup(groupId)) return;

    setIsDrawing(true);
    setIsComplete(false);
    setCurrentDrawingGroup(groupId);
    
    await new Promise(resolve => setTimeout(resolve, 1500));

    setGroups(prev => {
      return prev.map(g => {
        if (g.groupId === groupId) {
          return selectTeamsFromGroup(g, g.drawCount);
        }
        return g;
      });
    });

    setCurrentDrawingGroup('');
    
    if (checkAllComplete()) {
      setIsComplete(true);
    }
    setIsDrawing(false);
  }, [validateGroup, checkAllComplete]);

  /**
   * 重置抽签（保留导入数据和分组设置）
   */
  const reset = useCallback(() => {
    setGroups(prev => prev.map(g => ({
      ...g,
      teams: g.teams.map(t => ({ ...t, isSelected: false })),
      selectedTeams: []
    })));
    setIsDrawing(false);
    setIsComplete(false);
    setError(null);
    setCurrentDrawingGroup('');
  }, []);

  /**
   * 完全重置（包括导入数据）
   */
  const fullReset = useCallback(() => {
    setImportedData(null);
    setGroups([]);
    setIsDrawing(false);
    setIsComplete(false);
    setError(null);
    setCurrentDrawingGroup('');
    setDefaultDrawCount(2);
  }, []);

  /**
   * 获取未完成抽签的分组数量
   */
  const getRemainingGroupsCount = useCallback((): number => {
    return groups.filter(g => g.selectedTeams.length === 0).length;
  }, [groups]);

  return {
    defaultDrawCount,
    setDefaultDrawCount,
    setAllDrawCounts,
    importedData,
    isDrawing,
    isComplete,
    groups,
    error,
    currentDrawingGroup,
    handleImport,
    updateGroupDrawCount,
    drawGroup,
    reset,
    fullReset,
    getRemainingGroupsCount
  };
}
