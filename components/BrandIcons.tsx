import React from 'react';
import Svg, { Circle, Line, Path, Polygon, Rect } from 'react-native-svg';

export function DieIcon({ color }: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Rect x={3} y={3} width={18} height={18} rx={4} stroke={color} strokeWidth={1.75} />
      <Circle cx={8.5} cy={8.5} r={1.2} fill={color} />
      <Circle cx={15.5} cy={8.5} r={1.2} fill={color} />
      <Circle cx={12} cy={12} r={1.2} fill={color} />
      <Circle cx={8.5} cy={15.5} r={1.2} fill={color} />
      <Circle cx={15.5} cy={15.5} r={1.2} fill={color} />
    </Svg>
  );
}

export function FlameOutlineIcon({ color }: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5C12 2.5 17.5 7 17.5 13a5.5 5.5 0 0 1-11 0c0-2.5 1.3-4.7 2.5-6.2 0 1.8 1 2.7 2 2.7 0-2.5 1-5 1-7z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function FlameFilledIcon({ size = 16, color = '#E03E2D' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5C12 2.5 17.5 7 17.5 13a5.5 5.5 0 0 1-11 0c0-2.5 1.3-4.7 2.5-6.2 0 1.8 1 2.7 2 2.7 0-2.5 1-5 1-7z"
        fill={color}
        stroke={color}
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ArtTod() {
  return (
    <Svg width={112} height={92} viewBox="0 0 112 92" fill="none">
      <Rect x={8} y={10} width={60} height={44} rx={16} fill="rgba(255,255,255,0.22)" />
      <Path d="M22 54L16 66L34 54H22Z" fill="rgba(255,255,255,0.22)" />
      <Rect x={44} y={30} width={60} height={44} rx={16} stroke="#FFFFFF" strokeWidth={3} />
      <Path d="M90 74L96 84L78 74H90Z" fill="#FFFFFF" />
    </Svg>
  );
}

export function ArtNhie() {
  return (
    <Svg width={112} height={92} viewBox="0 0 112 92" fill="none">
      <Rect x={18} y={18} width={48} height={62} rx={10} transform="rotate(-11 18 18)" fill="rgba(28,25,23,0.14)" />
      <Rect x={46} y={12} width={48} height={62} rx={10} transform="rotate(9 46 12)" fill="rgba(28,25,23,0.2)" />
      <Rect x={32} y={14} width={48} height={62} rx={10} stroke="#1C1917" strokeWidth={3} />
    </Svg>
  );
}

export function ArtWyr() {
  return (
    <Svg width={112} height={92} viewBox="0 0 112 92" fill="none">
      <Path d="M56 12A34 34 0 0 0 56 80V12Z" fill="rgba(255,255,255,0.26)" />
      <Circle cx={56} cy={46} r={34} stroke="#FFFFFF" strokeWidth={3} />
      <Line x1={56} y1={12} x2={56} y2={80} stroke="#FFFFFF" strokeWidth={3} />
    </Svg>
  );
}

export function ArtPtb() {
  return (
    <Svg width={112} height={92} viewBox="0 0 112 92" fill="none">
      <Circle cx={56} cy={46} r={34} stroke="rgba(255,255,255,0.34)" strokeWidth={3} />
      <Circle cx={56} cy={46} r={20} fill="#FFFFFF" />
    </Svg>
  );
}

export function MarkTruth() {
  return (
    <Svg width={28} height={28} viewBox="0 0 28 28" fill="none">
      <Circle cx={14} cy={14} r={11} stroke="rgba(255,255,255,0.8)" strokeWidth={2.2} />
      <Circle cx={14} cy={14} r={4} fill="#FFFFFF" />
    </Svg>
  );
}

export function MarkDare() {
  return (
    <Svg width={28} height={28} viewBox="0 0 28 28" fill="none">
      <Polygon points="14,3 25,23 3,23" stroke="rgba(255,255,255,0.85)" strokeWidth={2.2} strokeLinejoin="round" />
    </Svg>
  );
}
