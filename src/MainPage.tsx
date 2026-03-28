import React, { useEffect, useRef, useState } from 'react';

type Drop = {
    label: string
    value: number
}

export const MainPage: React.FC = () => {
    const canvasTextRef = useRef<HTMLCanvasElement>(null);
    const canvasImageRef = useRef<HTMLCanvasElement>(null);
    const text = 'Dendor'; // здесь можно присвоить любой текст

    // Состояние для хранения бинарной матрицы (опционально)
    const [binaryMatrix, setBinaryMatrix] = useState<{ column: number, row: number, values: Drop[] }[][]>([]);

    console.log(binaryMatrix)

    useEffect(() => {
        const canvas = canvasTextRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Очищаем canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Рисуем текст
        ctx.font = "25px Arial";
        ctx.fillStyle = "black";
        ctx.fillText(text, 10, 30);

        // Получаем ImageData
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const { width, height, data } = imageData;

        // Создаём двумерный массив [height][width], заполняем 0
        const matrix: { column: number, row: number, values: Drop[] }[][] = Array(height)
            .fill(null)
            .map(() => Array(width).fill({ column: 0, row: 0, values: [] }));

        // Проходим по всем пикселям
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const index = (y * width + x) * 4; // смещение в data
                const a = data[index + 3];

                const isText = a > 0;

                matrix[y][x] = isText ? { column: y, row: x, values: [{ label: "A1", value: 0.8 }] } : { column: y, row: x, values: [{ label: "A0", value: 0 }] };
            }
        }

        setBinaryMatrix(matrix);

        console.log('Binary matrix:', matrix);
    }, [text]);

    return (
        <div>
            <canvas
                ref={canvasTextRef}
                width={105}
                height={45}
                style={{display: 'none'}}
            />
            <canvas
                ref={canvasImageRef}
                style={{ border: '1px solid black' }}
            />
        </div>
    );
};

export default MainPage;