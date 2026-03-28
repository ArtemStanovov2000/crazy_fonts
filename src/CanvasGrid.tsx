import { useEffect, useRef } from 'react';
import type { Map } from './simbolsArr';
import { simbolsArr } from './simbolsArr';

interface CanvasGridProps {
  map: Map[][];
  rowsCount: number;
  colsCount: number;
  cellSize?: number;
  redrawTrigger?: number; // добавили
}

const CanvasGrid: React.FC<CanvasGridProps> = ({map, rowsCount, colsCount, cellSize = 20, redrawTrigger }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawSymbol = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, simbolIndex: number, color: string, opacity: number) => {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.font = `${18}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const symbol = simbolsArr[simbolIndex];
    ctx.fillText(symbol, x + width / 2, y + height / 2);
    ctx.restore();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = colsCount * cellSize;
    canvas.height = rowsCount * cellSize;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < rowsCount; row++) {
      for (let col = 0; col < colsCount; col++) {
        const cell = map[col]?.[row];
        if (!cell) continue;

        const x = col * cellSize;
        const y = row * cellSize;

        drawSymbol(ctx, x, y, cellSize, cellSize, cell.simbolIndex, cell.color, cell.opacity);
      }
    }
  }, [map, rowsCount, colsCount, cellSize, redrawTrigger]); // добавили зависимость

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: 'block',
        width: colsCount * cellSize,
        height: rowsCount * cellSize,
      }}
    />
  );
};

export default CanvasGrid;