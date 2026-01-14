import React from 'react';

interface SVGGradientTextProps {
    text: string;
    gradientId: string;
    colors: string[];
    stops?: string[]; // Optional custom stops (e.g. ['0%', '45%', '100%'])
    textShadow?: string;
    fontSize?: number;
    fontWeight?: number;
    fontFamily?: string;
    letterSpacing?: number;
    className?: string;
    textAnchor?: 'start' | 'middle' | 'end';
    direction?: 'horizontal' | 'vertical' | 'diagonal';
}

/**
 * SVG-based gradient text that renders correctly in BOTH browser AND html-to-image/html2canvas.
 * This is the ONLY way to get gradient text in exported images/PDFs.
 */
const SVGGradientText: React.FC<SVGGradientTextProps> = ({
    text,
    gradientId,
    colors,
    stops,
    textShadow,
    fontSize = 24,
    fontWeight = 900,
    fontFamily = "'Exo 2', 'Inter', sans-serif",
    letterSpacing = -0.5,
    className = '',
    textAnchor = 'middle',
    direction = 'vertical',
}) => {
    // Calculate gradient direction
    const getGradientCoords = () => {
        switch (direction) {
            case 'horizontal':
                return { x1: '0%', y1: '50%', x2: '100%', y2: '50%' };
            case 'vertical':
                return { x1: '50%', y1: '0%', x2: '50%', y2: '100%' };
            case 'diagonal':
                return { x1: '0%', y1: '0%', x2: '100%', y2: '100%' };
            default:
                return { x1: '50%', y1: '0%', x2: '50%', y2: '100%' };
        }
    };

    const coords = getGradientCoords();

    // Handle multi-line text
    const lines = text.split('\n');
    const lineHeight = fontSize * 1.1;
    const totalHeight = lineHeight * lines.length;

    // Calculate x position based on anchor
    const xPos = textAnchor === 'start' ? '0%' : textAnchor === 'end' ? '100%' : '50%';

    return (
        <svg
            className={className}
            style={{
                overflow: 'visible',
                display: 'block',
                width: '100%',
                height: totalHeight,
            }}
            preserveAspectRatio="xMidYMid meet"
        >
            <defs>
                <linearGradient id={gradientId} {...coords}>
                    {colors.map((color, index) => {
                        const defaultOffset = `${(index / Math.max(colors.length - 1, 1)) * 100}%`;
                        const offset = stops && stops[index] ? stops[index] : defaultOffset;
                        return (
                            <stop
                                key={index}
                                offset={offset}
                                stopColor={color}
                            />
                        );
                    })}
                </linearGradient>
            </defs>
            {lines.map((line, index) => (
                <text
                    key={index}
                    x={xPos}
                    y={(index + 0.85) * lineHeight}
                    textAnchor={textAnchor}
                    fill={`url(#${gradientId})`}
                    style={{
                        fontSize: `${fontSize}px`,
                        fontWeight,
                        fontFamily,
                        letterSpacing: `${letterSpacing}px`,
                        textShadow: textShadow,
                    }}
                >
                    {line}
                </text>
            ))}
        </svg>
    );
};

export default SVGGradientText;
