import React from 'react';

interface GradientTextProps {
    text: string;
    gradientId: string;
    gradientColors: string[]; // Array of color stops
    gradientDirection?: 'horizontal' | 'vertical' | 'diagonal';
    fontSize: number;
    fontWeight?: number;
    fontFamily?: string;
    letterSpacing?: string;
    className?: string;
    style?: React.CSSProperties;
    textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
    lineHeight?: number;
    dropShadow?: string;
}

/**
 * SVG-based gradient text component that renders identically in both
 * browser view AND html-to-image captures (for PDF/Image exports)
 */
const GradientText: React.FC<GradientTextProps> = ({
    text,
    gradientId,
    gradientColors,
    gradientDirection = 'vertical',
    fontSize,
    fontWeight = 900,
    fontFamily = "'Inter', -apple-system, sans-serif",
    letterSpacing = 'normal',
    className = '',
    style = {},
    textTransform = 'none',
    lineHeight = 1,
    dropShadow,
}) => {
    // Calculate gradient coordinates based on direction
    const getGradientCoords = () => {
        switch (gradientDirection) {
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
    const totalHeight = fontSize * lineHeight * lines.length;

    // Apply text transform
    const transformText = (t: string) => {
        switch (textTransform) {
            case 'uppercase': return t.toUpperCase();
            case 'lowercase': return t.toLowerCase();
            case 'capitalize': return t.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            default: return t;
        }
    };

    return (
        <svg
            className={className}
            style={{
                overflow: 'visible',
                display: 'block',
                ...style,
            }}
            width="100%"
            height={totalHeight}
            viewBox={`0 0 500 ${totalHeight}`}
            preserveAspectRatio="xMidYMid meet"
        >
            <defs>
                <linearGradient id={gradientId} {...coords}>
                    {gradientColors.map((color, index) => (
                        <stop
                            key={index}
                            offset={`${(index / (gradientColors.length - 1)) * 100}%`}
                            stopColor={color}
                        />
                    ))}
                </linearGradient>
                {dropShadow && (
                    <filter id={`${gradientId}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor={dropShadow} floodOpacity="0.6" />
                    </filter>
                )}
            </defs>
            {lines.map((line, index) => (
                <text
                    key={index}
                    x="50%"
                    y={(index + 1) * fontSize * lineHeight - (fontSize * 0.15)}
                    textAnchor="middle"
                    dominantBaseline="auto"
                    fill={`url(#${gradientId})`}
                    style={{
                        fontSize: `${fontSize}px`,
                        fontWeight,
                        fontFamily,
                        letterSpacing,
                    }}
                    filter={dropShadow ? `url(#${gradientId}-shadow)` : undefined}
                >
                    {transformText(line)}
                </text>
            ))}
        </svg>
    );
};

export default GradientText;
