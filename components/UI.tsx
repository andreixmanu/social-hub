import { GAME_COLORS, RADII } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { ChevronLeft } from 'lucide-react-native';
import React, { ReactNode, useEffect, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FlameFilledIcon } from './BrandIcons';

export function AvatarDot({
  name,
  color,
  borderColor,
  style,
}: {
  name: string;
  color: string;
  borderColor?: string;
  style?: ViewStyle;
}) {
  return (
    <View
      style={[
        styles.avatarDot,
        { backgroundColor: color, borderWidth: borderColor ? 2 : 0, borderColor: borderColor ?? 'transparent' },
        style,
      ]}
    >
      <Text style={styles.avatarInitial}>{name.trim().charAt(0).toUpperCase() || '?'}</Text>
    </View>
  );
}

export function FlatSwitch({
  value,
  onToggle,
  activeColor,
  accessibilityLabel,
}: {
  value: boolean;
  onToggle: () => void;
  activeColor?: string;
  accessibilityLabel?: string;
}) {
  const { palette } = useTheme();
  const [translateX] = useState(() => new Animated.Value(value ? 18 : 0));

  useEffect(() => {
    Animated.timing(translateX, { toValue: value ? 18 : 0, duration: 150, useNativeDriver: true }).start();
  }, [translateX, value]);

  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      style={[styles.switchTrack, { backgroundColor: value ? (activeColor ?? palette.switchOn) : palette.switchTrack }]}
    >
      <Animated.View style={[styles.switchThumb, { transform: [{ translateX }] }]} />
    </Pressable>
  );
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  style,
}: {
  options: readonly { value: T; label: string; activeBg?: string; activeText?: string }[];
  value: T;
  onChange: (value: T) => void;
  style?: ViewStyle;
}) {
  const { palette } = useTheme();
  return (
    <View style={[styles.segmented, { backgroundColor: palette.surfaceAlt }, style]}>
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[styles.segmentedBtn, active && { backgroundColor: opt.activeBg ?? palette.surface }]}
          >
            <Text style={[styles.segmentedText, { color: active ? (opt.activeText ?? palette.text) : palette.textMuted }]}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function TopBar({
  backLabel,
  title,
  onBack,
  right,
}: {
  backLabel: string;
  title: string;
  onBack: () => void;
  right?: ReactNode;
}) {
  const { palette } = useTheme();
  return (
    <View style={[styles.topBar, { backgroundColor: palette.canvas, borderBottomColor: palette.hairline }]}>
      <View style={styles.topBarSideLeft}>
        <Pressable
          onPress={onBack}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Back to ${backLabel}`}
          style={({ pressed }) => [styles.topBarBack, pressed && { opacity: 0.6 }]}
        >
          <ChevronLeft size={20} color={palette.textMuted} strokeWidth={2} />
          <Text style={[styles.topBarBackText, { color: palette.textMuted }]} numberOfLines={1}>
            {backLabel}
          </Text>
        </Pressable>
      </View>
      <Text style={[styles.topBarTitle, { color: palette.text }]} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.topBarSideRight}>{right}</View>
    </View>
  );
}

export function CardCounter({ index, total, isSpicy }: { index: number; total: number; isSpicy?: boolean }) {
  const { palette } = useTheme();
  return (
    <View style={uiStyles.counterRow}>
      {isSpicy && <FlameFilledIcon size={15} color={GAME_COLORS.flame} />}
      <Text style={[uiStyles.counterText, { color: palette.textMuted }]}>
        {index + 1} / {total}
      </Text>
    </View>
  );
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  backgroundColor,
  textColor,
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'destructive';
  disabled?: boolean;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle;
}) {
  const { palette } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => {
        const bg =
          backgroundColor ??
          (variant === 'secondary'
            ? pressed ? palette.surfaceAlt : palette.surface
            : variant === 'destructive'
              ? pressed ? GAME_COLORS.coralHover : GAME_COLORS.coral
              : GAME_COLORS.cobalt);
        return [
          styles.btnBase,
          {
            backgroundColor: bg,
            borderWidth: variant === 'secondary' ? 1 : 0,
            borderColor: variant === 'secondary' ? palette.hairline : 'transparent',
            opacity: disabled ? 0.4 : variant !== 'secondary' && pressed ? 0.9 : 1,
          },
          style,
        ];
      }}
    >
      <Text style={[styles.btnText, { color: textColor ?? (variant === 'secondary' ? palette.text : '#FFFFFF') }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function BottomSheet({ visible, onClose, children }: { visible: boolean; onClose: () => void; children: ReactNode }) {
  const { palette } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={[styles.sheetBackdrop, { backgroundColor: palette.scrim }]} onPress={onClose}>
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={[
            styles.sheetPanel,
            {
              backgroundColor: palette.surface,
              borderTopColor: palette.hairline,
              paddingBottom: Math.max(insets.bottom + 16, 32),
            },
          ]}
        >
          <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function ToastHost() {
  const { toastMessage } = useGame();
  const { palette } = useTheme();
  const insets = useSafeAreaInsets();
  if (!toastMessage) return null;

  return (
    <View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[styles.toast, { bottom: Math.max(insets.bottom + 76, 84), backgroundColor: palette.text }]}
    >
      <Text style={[styles.toastText, { color: palette.canvas }]}>{toastMessage}</Text>
    </View>
  );
}

export const uiStyles = StyleSheet.create({
  groupedSurface: { borderWidth: 1, borderRadius: RADII.lg, overflow: 'hidden' },
  listRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 14, paddingHorizontal: 16 },
  rowTitle: { fontFamily: 'Inter_Medium', fontSize: 15 },
  sectionHeading: { fontFamily: 'Inter_Medium', fontSize: 13, marginBottom: 8, marginLeft: 4 },
  emptyState: { borderWidth: 1, borderRadius: RADII.lg, padding: 20, alignItems: 'center' },
  emptyText: { fontFamily: 'Inter_Regular', fontSize: 14, lineHeight: 21, textAlign: 'center' },
  headerTextBtn: { height: 32, paddingHorizontal: 8, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  headerTextBtnLabel: { fontFamily: 'Inter_Medium', fontSize: 14 },
  iconActionBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  counterText: { fontFamily: 'Inter_Medium', fontSize: 14, fontVariant: ['tabular-nums'] },
  textInput: { height: 48, paddingHorizontal: 14, borderRadius: RADII.md, borderWidth: 1, fontFamily: 'Inter_Regular', fontSize: 15 },
});

const styles = StyleSheet.create({
  avatarDot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  avatarInitial: { fontFamily: 'Inter_SemiBold', fontSize: 12, color: '#FFFFFF' },
  switchTrack: { width: 46, height: 28, borderRadius: RADII.pill, padding: 3, justifyContent: 'center', flexShrink: 0 },
  switchThumb: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#FFFFFF' },
  segmented: { flexDirection: 'row', padding: 4, borderRadius: RADII.md },
  segmentedBtn: { flex: 1, height: 34, borderRadius: RADII.sm, alignItems: 'center', justifyContent: 'center' },
  segmentedText: { fontFamily: 'Inter_Medium', fontSize: 14 },
  topBar: { height: 52, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1 },
  topBarSideLeft: { width: 88, alignItems: 'flex-start' },
  topBarSideRight: { width: 88, alignItems: 'flex-end' },
  topBarBack: { flexDirection: 'row', alignItems: 'center', marginLeft: -4 },
  topBarBackText: { fontFamily: 'Inter_Medium', fontSize: 15, marginLeft: 2 },
  topBarTitle: { flex: 1, textAlign: 'center', fontFamily: 'Inter_SemiBold', fontSize: 16, letterSpacing: -0.2 },
  btnBase: { height: 48, paddingHorizontal: 20, borderRadius: RADII.md, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: 'Inter_Medium', fontSize: 15 },
  sheetBackdrop: { flex: 1, justifyContent: 'flex-end' },
  sheetPanel: { width: '100%', maxHeight: '75%', borderTopWidth: 1, borderTopLeftRadius: RADII.card, borderTopRightRadius: RADII.card, paddingTop: 24, paddingHorizontal: 20 },
  toast: { position: 'absolute', left: 20, right: 20, borderRadius: RADII.md, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  toastText: { fontFamily: 'Inter_Medium', fontSize: 14 },
});
