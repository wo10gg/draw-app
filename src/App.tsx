import { useDraw } from './hooks/useDraw';
import { Background } from './components/Background/Background';
import { ConfigPanel } from './components/ConfigPanel/ConfigPanel';
import { DrawButton } from './components/DrawButton/DrawButton';
import { GroupCard } from './components/GroupCard/GroupCard';
import './App.css';

/**
 * 主应用组件 - 答辩抽签系统
 */
function App() {
  const {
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
  } = useDraw();

  const handleCopyResult = () => {
    const resultText = groups.map(g => {
      const selected = g.selectedTeams.map(t => t.id).join('、');
      return `第${g.groupId}组：${selected}`;
    }).join('\n');
    
    navigator.clipboard.writeText(resultText).then(() => {
      alert('结果已复制到剪贴板！');
    });
  };

  return (
    <>
      <Background />
      <div className="app">
        <header className="header">
          <h1 className="title">
            <span className="title-icon">🎓</span>
            答辩抽签系统
          </h1>
          <p className="subtitle">M支队伍分成N组，每组抽出X支参与答辩</p>
        </header>

        <main className="main">
          <ConfigPanel
            teamCount={teamCount}
            setTeamCount={setTeamCount}
            groupCount={groupCount}
            setGroupCount={setGroupCount}
            drawCount={drawCount}
            setDrawCount={setDrawCount}
            disabled={isDrawing}
          />

          {error && (
            <div className="error-message">
              <span>⚠️</span> {error}
            </div>
          )}

          <DrawButton
            onDraw={startDraw}
            onReset={reset}
            isDrawing={isDrawing}
            isComplete={isComplete}
            disabled={false}
          />

          {isDrawing && currentDrawingGroup > 0 && (
            <div className="drawing-status">
              正在第 {currentDrawingGroup} 组抽签...
            </div>
          )}

          {groups.length > 0 && (
            <div className="results">
              <div className="results-header">
                <h2 className="results-title">抽签结果</h2>
                {isComplete && (
                  <button className="copy-button" onClick={handleCopyResult}>
                    📋 复制结果
                  </button>
                )}
              </div>
              <div className="groups-grid">
                {groups.map((group, index) => (
                  <GroupCard
                    key={group.groupId}
                    group={group}
                    isCurrentlyDrawing={isDrawing && currentDrawingGroup === group.groupId}
                    animationDelay={index * 100}
                  />
                ))}
              </div>
            </div>
          )}
        </main>

        <footer className="footer">
          <p>Made with ❤️ for Defense Presentation</p>
        </footer>
      </div>
    </>
  );
}

export default App;
