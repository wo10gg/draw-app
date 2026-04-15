import { useState, useCallback } from 'react';
import { TeamGroup, ImportData } from '../types';
import { groupTeamsByGroupId, selectTeamsFromGroup } from '../utils/draw';

/**
 * 抽签逻辑自定义Hook - 基于导入表格数据
 */
export function useDraw() {
  const [drawCount, setDrawCount] = useState<number>(2);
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
    setGroups([]);
    setIsComplete(false);
    setError(null);
  }, []);

  /**
   * 校验参数是否有效
   */
  const validateParams = useCallback((): boolean => {
    if (!importedData) {
      setError('请先导入队伍数据表格');
      return false;
    }
    if (drawCount < 1) {
      setError('每组抽签数量至少为1');
      return false;
    }
    for (const gid of importedData.groupIds) {
      const teamCount = importedData.teams.filter(t => t.groupId === gid).length;
      if (teamCount < drawCount) {
        setError(`第${gid}组只有 ${teamCount} 支队伍，不足 ${drawCount} 支，无法抽签`);
        return false;
      }
    }
    setError(null);
    return true;
  }, [importedData, drawCount]);

  /**
   * 执行抽签
   */
  const startDraw = useCallback(async () => {
    if (!validateParams() || !importedData) return;

    setIsDrawing(true);
    setIsComplete(false);
    setCurrentDrawingGroup('');

    const distributedGroups = groupTeamsByGroupId(importedData.teams, importedData.groupIds);
    setGroups(distributedGroups);

    for (let i = 0; i < distributedGroups.length; i++) {
      const gid = distributedGroups[i].groupId;
      setCurrentDrawingGroup(gid);
      await new Promise(resolve => setTimeout(resolve, 1500));

      setGroups(prev => {
        const newGroups = [...prev];
        newGroups[i] = selectTeamsFromGroup(newGroups[i], drawCount);
        return newGroups;
      });
    }

    setIsDrawing(false);
    setIsComplete(true);
    setCurrentDrawingGroup('');
  }, [importedData, drawCount, validateParams]);

  /**
   * 重置抽签（保留导入数据）
   */
  const reset = useCallback(() => {
    setGroups([]);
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
    setDrawCount(2);
  }, []);

  return {
    drawCount,
    setDrawCount,
    importedData,
    isDrawing,
    isComplete,
    groups,
    error,
    currentDrawingGroup,
    handleImport,
    startDraw,
    reset,
    fullReset
  };
}
