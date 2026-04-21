import { useDraw } from './hooks/useDraw';
import { Background } from './components/Background/Background';
import { FileImport } from './components/FileImport/FileImport';
import { GroupCard } from './components/GroupCard/GroupCard';
import './App.css';

/**
 * 主应用组件 - 答辩抽签系统
 */
function App() {
  const {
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

  const handleGroupDrawCountChange = (groupId: string, count: number) => {
    if (!isDrawing) {
      updateGroupDrawCount(groupId, count);
    }
  };

  const remainingCount = getRemainingGroupsCount();

  return (
    <>
      <Background />
      <div className="app">
        <header className="header">
          <h1 className="title">
            <span className="title-icon">🎓</span>
            答辩抽签系统
          </h1>
          <p className="subtitle">导入队伍表格，选择分组并设置抽签数量进行抽签</p>
        </header>

        <main className="main">
          <FileImport
            onImport={handleImport}
            importedData={importedData}
            disabled={isDrawing}
          />

          {error && (
            <div className="error-message">
              <span>⚠️</span> {error}
            </div>
          )}

          {importedData && (
            <div className="action-bar">
              <span className="status-text">
                {isComplete ? (
                  '🎉 所有分组已完成抽签'
                ) : (
                  <>还剩 <strong>{remainingCount}</strong> 个分组待抽签</>
                )}
              </span>
              <button 
                className="reset-button"
                onClick={isComplete ? reset : fullReset}
                disabled={isDrawing}
              >
                {isComplete ? '🔄 重新抽签' : '🗑️ 清空数据'}
              </button>
            </div>
          )}

          {isDrawing && currentDrawingGroup && (
            <div className="drawing-status">
              <span>正在第 {currentDrawingGroup} 组抽签...</span>
            </div>
          )}

          {groups.length > 0 && (
            <div className="results">
              <div className="results-header">
                <h2 className="results-title">分组抽签</h2>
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
                    isDrawing={isDrawing}
                    animationDelay={index * 100}
                    onDrawCountChange={handleGroupDrawCountChange}
                    onDraw={drawGroup}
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
