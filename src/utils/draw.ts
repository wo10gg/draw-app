import * as XLSX from 'xlsx';
import { Team, TeamGroup, ImportData } from '../types';

/**
 * 解析Excel/CSV文件，提取队伍编号和分组编号
 * @param file 上传的文件对象
 * @returns 解析后的导入数据
 */
export async function parseFile(file: File): Promise<ImportData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json<Record<string, string>>(worksheet);

        if (jsonData.length === 0) {
          reject(new Error('表格为空，请检查文件内容'));
          return;
        }

        const headers = Object.keys(jsonData[0]);
        if (headers.length < 2) {
          reject(new Error('表格至少需要两列：队伍编号和分组编号'));
          return;
        }

        const teamKey = headers[0];
        const groupKey = headers[1];

        const teams: Team[] = [];
        const groupSet = new Set<string>();

        for (const row of jsonData) {
          const teamId = String(row[teamKey] ?? '').trim();
          const groupId = String(row[groupKey] ?? '').trim();
          if (teamId && groupId) {
            teams.push({ id: teamId, groupId, isSelected: false });
            groupSet.add(groupId);
          }
        }

        if (teams.length === 0) {
          reject(new Error('未找到有效的队伍数据，请检查表格内容'));
          return;
        }

        const groupIds = Array.from(groupSet).sort((a, b) => {
          const numA = Number(a);
          const numB = Number(b);
          if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
          return a.localeCompare(b);
        });

        resolve({ teams, groupIds });
      } catch {
        reject(new Error('文件解析失败，请确保文件格式正确'));
      }
    };
    reader.onerror = () => reject(new Error('文件读取失败'));
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Fisher-Yates洗牌算法
 * @param array 待洗牌数组
 * @returns 洗牌后的新数组
 */
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * 按分组编号将队伍分组
 * @param teams 队伍数组
 * @param groupIds 分组编号数组
 * @param defaultDrawCount 默认抽签数量
 * @returns 分组结果
 */
export function groupTeamsByGroupId(teams: Team[], groupIds: string[], defaultDrawCount: number = 2): TeamGroup[] {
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
 * 从组内随机抽取指定数量的队伍
 * @param group 队伍组
 * @param drawCount 抽取数量
 * @returns 更新后的组
 */
export function selectTeamsFromGroup(group: TeamGroup, drawCount: number): TeamGroup {
  const shuffled = shuffleArray(group.teams);
  const selected = shuffled.slice(0, drawCount);

  const teams = group.teams.map(team => ({
    ...team,
    isSelected: selected.some(s => s.id === team.id)
  }));

  return {
    ...group,
    teams,
    selectedTeams: selected
  };
}
