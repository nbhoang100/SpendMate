// Boss 15/12: tap + shows Thêm chi / Chọn ảnh / Chụp ảnh / QR fading in
// gradually, staggered one by one. No gooey burst, no voice action.
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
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

function FadeOption({
  item,
  index,
  total,
  open,
  pal,
}: {
  readonly item: FabMenuItem;
  readonly index: number;
  readonly total: number;
  readonly open: boolean;
  readonly pal: V2Pal;
}) {
  const progress = useSharedValue(0);
  useEffect(() => {
    const order = total - 1 - index;
    progress.value = withDelay(
      open ? order * 80 : 0,
      withTiming(open ? 1 : 0, {
        duration: open ? 340 : 160,
        easing: Easing.out(Easing.cubic),
        reduceMotion: ReduceMotion.System,
      }),
    );
    return () => cancelAnimation(progress);
  }, [index, open, progress, total]);
  const style = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: 14 * (1 - progress.value) }, { scale: 0.96 + 0.04 * progress.value }],
  }));
  return (
    <Animated.View pointerEvents={open ? 'auto' : 'none'} style={style}>
      <PressScale
        scaleTo={0.96}
        accessibilityRole="button"
        accessibilityLabel={item.label}
        onPress={item.onPress}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          backgroundColor: pal.surface,
          borderWidth: 1,
          borderColor: item.border,
          borderRadius: 999,
          paddingLeft: 8,
          paddingRight: 16,
          paddingVertical: 8,
          boxShadow: pal.shadow,
        }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: item.bg,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Symbol name={item.icon} size={20} color={item.fg} />
        </View>
        <Text style={{ ...body(14, 700), color: pal.ink }}>{item.label}</Text>
      </PressScale>
    </Animated.View>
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
      duration: open ? 260 : 180,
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
      <View
        style={{
          position: 'absolute',
          right: 18,
          bottom: fabBottom + 70,
          alignItems: 'flex-end',
          gap: 12,
        }}
      >
        {items.map((item, index) => (
          <FadeOption
            key={item.key}
            item={item}
            index={index}
            total={items.length}
            open={open}
            pal={pal}
          />
        ))}
      </View>
    </View>
  );
}
