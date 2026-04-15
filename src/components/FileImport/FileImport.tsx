import { useRef, useState } from 'react';
import { ImportData } from '../../types';
import { parseFile } from '../../utils/draw';
import './FileImport.css';

interface FileImportProps {
  onImport: (data: ImportData) => void;
  drawCount: number;
  setDrawCount: (value: number) => void;
  importedData: ImportData | null;
  disabled: boolean;
}

/**
 * 文件导入组件 - 支持Excel/CSV导入队伍和分组数据
 */
export function FileImport({ onImport, drawCount, setDrawCount, importedData, disabled }: FileImportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const [parseError, setParseError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv'
    ];
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!validTypes.includes(file.type) && !['xlsx', 'xls', 'csv'].includes(ext || '')) {
      setParseError('请上传 Excel (.xlsx/.xls) 或 CSV (.csv) 文件');
      return;
    }

    try {
      setParseError(null);
      const data = await parseFile(file);
      setFileName(file.name);
      onImport(data);
    } catch (err) {
      setParseError(err instanceof Error ? err.message : '文件解析失败');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleClick = () => {
    if (!disabled) fileInputRef.current?.click();
  };

  const handleDrawCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setDrawCount(value);
  };

  return (
    <div className="file-import-panel">
      <div
        className={`drop-zone ${isDragging ? 'dragging' : ''} ${importedData ? 'has-data' : ''} ${disabled ? 'disabled' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleInputChange}
          className="file-input"
          disabled={disabled}
        />
        {importedData ? (
          <div className="import-success">
            <span className="import-icon">✅</span>
            <span className="import-info">
              已导入 <strong>{fileName}</strong>
            </span>
            <span className="import-stats">
              共 {importedData.teams.length} 支队伍，{importedData.groupIds.length} 个分组
            </span>
            {!disabled && (
              <span className="import-hint">点击重新导入</span>
            )}
          </div>
        ) : (
          <div className="drop-content">
            <span className="drop-icon">📂</span>
            <span className="drop-text">拖拽文件到此处，或点击上传</span>
            <span className="drop-hint">支持 .xlsx / .xls / .csv 格式</span>
            <span className="drop-format">
              表格格式：第一列为队伍编号，第二列为分组编号
            </span>
          </div>
        )}
      </div>

      {parseError && (
        <div className="parse-error">
          <span>⚠️</span> {parseError}
        </div>
      )}

      {importedData && (
        <div className="draw-count-section">
          <label className="draw-count-label">
            <span className="config-icon">🎯</span>
            每组抽签数量 (X)
          </label>
          <input
            type="number"
            className="draw-count-input"
            value={drawCount}
            onChange={handleDrawCountChange}
            min={1}
            max={50}
            disabled={disabled}
          />
        </div>
      )}

      {importedData && (
        <div className="data-preview">
          <h4 className="preview-title">📋 数据预览</h4>
          <div className="preview-groups">
            {importedData.groupIds.map(gid => {
              const count = importedData.teams.filter(t => t.groupId === gid).length;
              return (
                <span key={gid} className="preview-group-tag">
                  第{gid}组 ({count}支)
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
