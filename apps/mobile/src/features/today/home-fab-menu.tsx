// Lucian UX/UI Prompt #460 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#460
// Gooey menu adapted to SpendMate: the + blob stretches like a droplet, splits into
// Thêm chi / Chọn ảnh / Chụp ảnh / QR, and sucks them back in on close. No voice action.
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Symbol } from '../../ui/icons/symbol';
import type { SymbolName } from '../../ui/icons/symbols.generated';
import { PressScale } from '../../ui/primitives/press-scale';
import { body } from '../../ui/type/fonts';
import { useI18n } from '../../i18n/i18n';
import type { V2Pal } from './spendmate-v2-ui';

export interface FabMenuItem {
  readonly key: string;
  readonly label: string;
  readonly icon: SymbolName;
  readonly bg: string;
  readonly fg: string;
  readonly border: string;
  readonly onPress: () => void;
}

/** Arc offsets from the + centre (Lucian #460 radius, folded into the top-left quadrant). */
const ARC = [
  { x: -92, y: -18 },
  { x: -78, y: -62 },
  { x: -42, y: -90 },
  { x: 6, y: -98 },
] as const;
const FAB_RIGHT = 18;
const FAB_SIZE = 58;
const BTN = 52;

function GooeyOption({
  item,
  index,
  open,
  fabBottom,
  pal,
}: {
  readonly item: FabMenuItem;
  readonly index: number;
  readonly open: boolean;
  readonly fabBottom: number;
  readonly pal: V2Pal;
}) {
  const spot = ARC[index] ?? ARC[0];
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withDelay(
      open ? index * 45 : (3 - index) * 35,
      open
        ? withSpring(1, {
            damping: 13,
            stiffness: 190,
            mass: 0.9,
            reduceMotion: ReduceMotion.System,
          })
        : withTiming(0, {
            duration: 420,
            easing: Easing.bezier(0.55, -0.35, 0.4, 1),
            reduceMotion: ReduceMotion.System,
          }),
    );
    return () => cancelAnimation(progress);
  }, [index, open, progress]);
  const dist = Math.hypot(spot.x, spot.y);
  const angle = `${(Math.atan2(spot.y, spot.x) * 180) / Math.PI}deg`;
  const neckStyle = useAnimatedStyle(() => ({
    opacity: progress.value <= 0.02 || progress.value >= 0.98 ? 0 : 0.9,
    width: Math.max(0, dist * progress.value),
    height: 40 - 26 * progress.value,
    transform: [{ rotate: angle }],
  }));
  const blobStyle = useAnimatedStyle(() => ({
    opacity: progress.value <= 0.02 ? 0 : 1,
    transform: [
      { translateX: spot.x * progress.value },
      { translateY: spot.y * progress.value },
      { scale: 0.5 + 0.5 * progress.value },
    ],
  }));
  const labelStyle = useAnimatedStyle(() => ({
    opacity: Math.max(0, (progress.value - 0.55) / 0.45),
    transform: [
      { translateX: spot.x * progress.value - 6 * (1 - progress.value) },
      { translateY: spot.y * progress.value },
    ],
  }));
  const centreRight = FAB_RIGHT + FAB_SIZE / 2;
  const centreBottom = fabBottom + FAB_SIZE / 2;
  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            right: centreRight,
            bottom: centreBottom - 20,
            borderRadius: 99,
            backgroundColor: pal.amber,
            transformOrigin: 'right center',
          },
          neckStyle,
        ]}
      />
      <Animated.View
        pointerEvents={open ? 'auto' : 'none'}
        style={[
          { position: 'absolute', right: centreRight - BTN / 2, bottom: centreBottom - BTN / 2 },
          blobStyle,
        ]}
      >
        <PressScale
          scaleTo={0.9}
          accessibilityRole="button"
          accessibilityLabel={item.label}
          onPress={item.onPress}
          style={{
            width: BTN,
            height: BTN,
            borderRadius: BTN / 2,
            backgroundColor: item.bg,
            borderWidth: 2,
            borderColor: pal.amber,
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: pal.shadow,
          }}
        >
          <Symbol name={item.icon} size={23} color={item.fg} />
        </PressScale>
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        style={[
          { position: 'absolute', right: centreRight + BTN / 2 + 8, bottom: centreBottom - 15 },
          labelStyle,
        ]}
      >
        <View
          style={{
            backgroundColor: pal.surface,
            borderWidth: 1,
            borderColor: pal.line,
            borderRadius: 999,
            paddingHorizontal: 12,
            paddingVertical: 7,
            boxShadow: pal.shadow,
          }}
        >
          <Text style={{ ...body(13, 700), color: pal.ink }}>{item.label}</Text>
        </View>
      </Animated.View>
    </>
  );
}

export function HomeFabMenu({
  open,
  items,
  fabBottom,
  dark,
  pal,
  onClose,
}: {
  readonly open: boolean;
  readonly items: readonly FabMenuItem[];
  readonly fabBottom: number;
  readonly dark: boolean;
  readonly pal: V2Pal;
  readonly onClose: () => void;
}) {
  const { t } = useI18n();
  const scrim = useSharedValue(0);
  useEffect(() => {
    scrim.value = withTiming(open ? 1 : 0, {
      duration: open ? 250 : 200,
      reduceMotion: ReduceMotion.System,
    });
    return () => cancelAnimation(scrim);
  }, [open, scrim]);
  const scrimStyle = useAnimatedStyle(() => ({ opacity: scrim.value }));
  return (
    <View
      pointerEvents={open ? 'auto' : 'none'}
      style={{ position: 'absolute', inset: 0, zIndex: 25 }}
    >
      <Animated.View
        style={[
          {
            position: 'absolute',
            inset: 0,
            backgroundColor: dark ? 'rgba(0,0,0,.42)' : 'rgba(43,29,8,.24)',
          },
          scrimStyle,
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('v2.today.closeMenu')}
          onPress={onClose}
          style={{ position: 'absolute', inset: 0 }}
        />
      </Animated.View>
      {items.map((item, index) => (
        <GooeyOption
          key={item.key}
          item={item}
          index={index}
          open={open}
          fabBottom={fabBottom}
          pal={pal}
        />
      ))}
    </View>
  );
}
