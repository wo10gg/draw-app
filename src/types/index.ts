export interface Team {
  id: string;
  isSelected: boolean;
}

export interface TeamGroup {
  groupId: number;
  teams: Team[];
  selectedTeams: Team[];
}

export interface AppState {
  teamCount: number;
  groupCount: number;
  drawCount: number;
  isDrawing: boolean;
  isComplete: boolean;
  groups: TeamGroup[];
  error: string | null;
}
