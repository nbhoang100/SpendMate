import { Text } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { Symbol } from '../../ui/icons/symbol';
import type { SymbolName } from '../../ui/icons/symbols.generated';
import { PressScale } from '../../ui/primitives/press-scale';
import { body } from '../../ui/type/fonts';
import type { OnboardingPalette } from './onboarding-palette';

/** The wide button at the foot of each legacy reach-flow page. The last page's is the warm accent. */
export function OnboardingCta({
  label,
  icon,
  hot,
  pal,
  onPress,
  dim = false,
}: {
  readonly label: string;
  readonly icon: SymbolName;
  readonly hot: boolean;
  readonly pal: OnboardingPalette;
  readonly onPress: () => void;
  /** Nothing to go on with yet: the button is dim and does nothing. */
  readonly dim?: boolean;
}) {
  const bg = hot ? pal.accent : pal.btnBg;
  const fg = hot ? pal.onAccent : pal.btnFg;
  const fill = useAnimatedStyle(() => ({
    backgroundColor: withTiming(bg, { duration: 400 }),
    opacity: withTiming(dim ? 0.35 : 1, { duration: 200 }),
  }));
  return (
    <PressScale
      scaleTo={dim ? 1 : 0.97}
      onPress={dim ? () => undefined : onPress}
      accessibilityRole="button"
      accessibilityState={{ disabled: dim }}
      style={{ marginTop: 16, flexShrink: 0 }}
    >
      <Animated.View
        style={[
          {
            height: 58,
            borderRadius: 99,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: hot ? pal.accentShadow : 'none',
          },
          fill,
        ]}
      >
        <Text style={{ ...body(17, 700), color: fg }}>{label}</Text>
        <Symbol name={icon} size={20} color={fg} />
      </Animated.View>
    </PressScale>
  );
}
