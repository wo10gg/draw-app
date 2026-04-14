import { Team, TeamGroup } from '../types';

/**
 * 生成指定数量的队伍编号
 * @param count 队伍总数
 * @returns 队伍数组
 */
export function generateTeams(count: number): Team[] {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1).padStart(2, '0'),
    isSelected: false
  }));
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
 * 将队伍随机分成指定数量的组
 * @param teams 队伍数组
 * @param groupCount 分组数量
 * @returns 分组结果
 */
export function distributeTeams(teams: Team[], groupCount: number): TeamGroup[] {
  const shuffled = shuffleArray(teams);
  const baseSize = Math.floor(shuffled.length / groupCount);
  const remainder = shuffled.length % groupCount;

  let teamsCopy = [...shuffled];
  return Array.from({ length: groupCount }, (_, i) => {
    const size = baseSize + (i < remainder ? 1 : 0);
    const groupTeams = teamsCopy.splice(0, size);
    return {
      groupId: i + 1,
      teams: groupTeams,
      selectedTeams: []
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
