// components/Simple3DViewer.jsx
import React, { useRef, useEffect } from 'react';

const Simple3DViewer = ({ imageUrl }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = imageUrl;

        img.onload = () => {
            // Draw image with 3D effect
            draw3DEffect(ctx, img);
        };

        const draw3DEffect = (ctx, img) => {
            const width = canvas.width;
            const height = canvas.height;

            // Clear canvas
            ctx.clearRect(0, 0, width, height);

            // Draw shadow
            ctx.save();
            ctx.shadowColor = 'rgba(212, 175, 55, 0.5)';
            ctx.shadowBlur = 20;
            ctx.shadowOffsetX = 10;
            ctx.shadowOffsetY = 10;

            // Draw image with perspective
            ctx.beginPath();
            ctx.moveTo(50, 50);
            ctx.lineTo(width - 50, 50);
            ctx.lineTo(width - 20, height - 50);
            ctx.lineTo(80, height - 50);
            ctx.closePath();
            ctx.clip();

            ctx.drawImage(img, 40, 40, width - 80, height - 80);
            ctx.restore();

            // Add highlights
            ctx.beginPath();
            ctx.moveTo(60, 60);
            ctx.lineTo(100, 60);
            ctx.lineTo(60, 100);
            ctx.closePath();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.fill();
        };

        // Auto-rotate effect
        let rotation = 0;
        const animate = () => {
            canvas.style.transform = `perspective(1000px) rotateY(${rotation}deg)`;
            rotation += 0.5;
            if (rotation >= 360) rotation = 0;
            requestAnimationFrame(animate);
        };
        animate();
    }, [imageUrl]);

    return (
        <canvas
            ref={canvasRef}
            width={300}
            height={400}
            style={{
                width: '100%',
                maxWidth: '300px',
                height: '400px',
                margin: '0 auto',
                display: 'block',
                borderRadius: '10px',
                transition: 'transform 0.1s linear'
            }}
        />
    );
};

export default Simple3DViewer;