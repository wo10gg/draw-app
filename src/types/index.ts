export interface Team {
  id: string;
  groupId: string;
  isSelected: boolean;
}

export interface TeamGroup {
  groupId: string;
  teams: Team[];
  selectedTeams: Team[];
  drawCount: number;
}

export interface ImportData {
  teams: Team[];
  groupIds: string[];
}
