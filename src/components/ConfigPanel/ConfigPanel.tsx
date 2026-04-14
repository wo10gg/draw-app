import './ConfigPanel.css';

interface ConfigPanelProps {
  teamCount: number;
  setTeamCount: (value: number) => void;
  groupCount: number;
  setGroupCount: (value: number) => void;
  drawCount: number;
  setDrawCount: (value: number) => void;
  disabled: boolean;
}

/**
 * 配置面板组件 - 参数输入
 */
export function ConfigPanel({
  teamCount,
  setTeamCount,
  groupCount,
  setGroupCount,
  drawCount,
  setDrawCount,
  disabled
}: ConfigPanelProps) {
  const handleChange = (setter: (value: number) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setter(value);
  };

  return (
    <div className="config-panel">
      <div className="config-item">
        <label className="config-label">
          <span className="config-icon">🏟️</span>
          队伍数量 (M)
        </label>
        <input
          type="number"
          className="config-input"
          value={teamCount}
          onChange={handleChange(setTeamCount)}
          min={1}
          max={100}
          disabled={disabled}
        />
      </div>
      <div className="config-item">
        <label className="config-label">
          <span className="config-icon">👥</span>
          分组数量 (N)
        </label>
        <input
          type="number"
          className="config-input"
          value={groupCount}
          onChange={handleChange(setGroupCount)}
          min={1}
          max={20}
          disabled={disabled}
        />
      </div>
      <div className="config-item">
        <label className="config-label">
          <span className="config-icon">🎯</span>
          每组抽签 (X)
        </label>
        <input
          type="number"
          className="config-input"
          value={drawCount}
          onChange={handleChange(setDrawCount)}
          min={1}
          max={10}
          disabled={disabled}
        />
      </div>
    </div>
  );
}
