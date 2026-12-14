import { useEffect } from 'react';
import { Text, View, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  Canvas,
  Circle,
  Group,
  LinearGradient,
  Oval,
  Path,
  Skia,
  Text as SkiaText,
  matchFont,
  vec,
} from '@shopify/react-native-skia';

import type { CategoryRow } from '@6pm/domain';

import type { ThemeId } from '@6pm/theme';

import { useHomeDark } from '../../data/home-theme';
import { useI18n } from '../../i18n/i18n';
import { useLookSettings } from '../looks/look-settings-provider';
import { Symbol, isSymbolName } from '../../ui/icons/symbol';
import { PressScale } from '../../ui/primitives/press-scale';
import { body } from '../../ui/type/fonts';
import { specForCategory, type AmountKey, type V2CategorySpec } from './home-v2-model';

export const V2_LIGHT = {
  bg: '#FAF5EC',
  surface: '#FFFDF6',
  surface2: '#F1E7D2',
  surface3: '#FBF5E7',
  ink: '#2B1D08',
  ink2: '#7A6748',
  ink3: '#AE9A72',
  line: '#EADFC6',
  track: '#ECE3CB',
  amber: '#dd8a0b',
  amber2: '#f6bd60',
  amberDeep: '#b96e04',
  amberSoft: '#FCEFD2',
  red: '#e5484d',
  chip: '#F3EBD8',
  gradient: 'linear-gradient(140deg,#eda427,#dd8a0b 55%,#b96e04)',
  cardGradient: 'linear-gradient(145deg,#FFF7E0,#FFE9BE 58%,#FFDFA8)',
  shadow: '0 14px 32px rgba(120,80,10,.12)',
};
export const V2_DARK = {
  ...V2_LIGHT,
  bg: '#171106',
  surface: '#241A0D',
  surface2: '#32240F',
  surface3: '#1F1608',
  ink: '#F7EBD2',
  ink2: '#C4A97A',
  ink3: '#8A744C',
  line: '#3A2C15',
  track: '#383126',
  amber: '#f0a832',
  amberDeep: '#f6bd60',
  amberSoft: '#3A2A10',
  chip: '#32240F',
  gradient: 'linear-gradient(140deg,#c07f10,#9a6203 55%,#7c4d02)',
  cardGradient: 'linear-gradient(145deg,#38270E,#2A1D0A 58%,#241A0D)',
  shadow: '0 14px 32px rgba(0,0,0,.35)',
};
export type V2Pal = typeof V2_LIGHT;

/** Noel by day: icy blue-green, pine ink, green accent, red/gold highlights. Seasonal pattern: docs/adr/0002-seasonal-themes.md. */
export const V2_NOEL_LIGHT: V2Pal = {
  bg: '#DFF3EA',
  surface: '#F4FBF6',
  surface2: '#CDE9DA',
  surface3: '#E7F6EE',
  ink: '#0B3D2E',
  ink2: '#356554',
  ink3: '#7FA894',
  line: '#BFE0CF',
  track: '#CDE9DA',
  amber: '#177245',
  amber2: '#E9B44C',
  amberDeep: '#0B5A34',
  amberSoft: '#FBE3E0',
  red: '#D92B2B',
  chip: '#D8F0E2',
  gradient: 'linear-gradient(140deg,#1B7A4B,#0E5A3C 52%,#0B4A3A)',
  cardGradient: 'linear-gradient(145deg,#EFFBF2,#D8F0E2 58%,#E2F2EC)',
  shadow: '0 14px 32px rgba(11,61,46,.16)',
};
/** Noel by night: deep blue-green, mint ink, green accent, red hat warmth. */
export const V2_NOEL_DARK: V2Pal = {
  ...V2_NOEL_LIGHT,
  bg: '#0A2530',
  surface: '#10333A',
  surface2: '#16404A',
  surface3: '#0E2C3E',
  ink: '#EAF6F0',
  ink2: '#A9CFC2',
  ink3: '#6E9A94',
  line: '#1E4A52',
  track: '#1A4250',
  amber: '#35B26F',
  amberDeep: '#7ED6A5',
  amberSoft: '#143D33',
  chip: '#16404A',
  gradient: 'linear-gradient(140deg,#1E7A4F,#0F4A3E 52%,#14486E)',
  cardGradient: 'linear-gradient(145deg,#16404A,#10333A 58%,#0E2C3E)',
  shadow: '0 14px 32px rgba(0,0,0,.4)',
};

export const v2Pal = (dark: boolean, look: ThemeId = 'white'): V2Pal =>
  look === 'noel' ? (dark ? V2_NOEL_DARK : V2_NOEL_LIGHT) : dark ? V2_DARK : V2_LIGHT;

/** The palette every V2 screen wears: chosen theme plus the Sáng/Tối toggle. */
export function useV2Pal(): V2Pal {
  const dark = useHomeDark();
  const { look } = useLookSettings();
  return v2Pal(dark, look);
}

/** Whether the Noel theme is on (Santa cat, snow, garland accents). */
export function useNoel(): boolean {
  return useLookSettings().look === 'noel';
}

const SNOWFLAKES = Array.from(
  { length: 110 },
  (_, i) => [(i * 37 + 3) % 100, (i * 23) % 90, 1.5 + (i % 5) * 0.9] as const,
);

/** Falling snow over every tab in a seasonal theme; pointer-transparent, reduce-motion safe. */
function Snowflake({
  left,
  size,
  delay,
  duration,
  dark,
  drift = 14,
}: {
  readonly left: number;
  readonly size: number;
  readonly delay: number;
  readonly duration: number;
  readonly dark: boolean;
  readonly drift?: number;
}) {
  const reduce = useReducedMotion();
  const fall = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    fall.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1),
    );
    return () => cancelAnimation(fall);
  }, [delay, duration, fall, reduce]);
  const style = useAnimatedStyle(() => ({
    opacity: reduce
      ? 0.7
      : fall.value < 0.08
        ? fall.value / 0.08
        : 1 - Math.max(0, fall.value - 0.9) / 0.1,
    transform: [
      { translateY: reduce ? 0 : -40 + fall.value * 900 },
      { translateX: reduce ? 0 : Math.sin(fall.value * 12.56 + left) * drift },
    ],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: `${left}%`,
          top: 0,
          width: size,
          height: size,
          borderRadius: size,
          backgroundColor: dark ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.95)',
          boxShadow: '0 0 5px rgba(255,255,255,.9)',
        },
        style,
      ]}
    />
  );
}

/** Small lit pine with star, ornaments and snow — shared Christmas scene piece. */
export function ChristmasTree({ scale = 1 }: { readonly scale?: number }) {
  return (
    <View pointerEvents="none" style={{ alignItems: 'center', transform: [{ scale }] }}>
      <Symbol name="star" size={22} fill={1} color="#F6C453" />
      {[44, 62, 80].map((width, index) => (
        <View
          key={width}
          style={{
            width: 0,
            height: 0,
            marginTop: index === 0 ? -4 : -18,
            borderLeftWidth: width / 2,
            borderRightWidth: width / 2,
            borderBottomWidth: 42,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: index === 1 ? '#1E7A4F' : '#145C3A',
          }}
        />
      ))}
      <View style={{ width: 10, height: 12, marginTop: -4, backgroundColor: '#6B4226' }} />
      {[
        [18, 34, '#E4572E'],
        [34, 52, '#F6C453'],
        [12, 66, '#F6C453'],
        [38, 78, '#D92B2B'],
        [24, 92, '#E4572E'],
      ].map(([left, top, color], i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: left as number,
            top: top as number,
            width: 7,
            height: 7,
            borderRadius: 4,
            backgroundColor: color as string,
            boxShadow: '0 0 6px rgba(246,196,83,.9)',
          }}
        />
      ))}
    </View>
  );
}

export function ChristmasGift({
  size = 30,
  color = '#D92B2B',
}: {
  readonly size?: number;
  readonly color?: string;
}) {
  return (
    <View
      pointerEvents="none"
      style={{
        width: size,
        height: size * 0.82,
        borderRadius: 4,
        backgroundColor: color,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          position: 'absolute',
          left: size / 2 - 3,
          top: 0,
          bottom: 0,
          width: 6,
          backgroundColor: '#F6C453',
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 5,
          height: 5,
          backgroundColor: 'rgba(246,196,83,.85)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: size / 2 - 8,
          top: -2,
          width: 8,
          height: 8,
          borderRadius: 4,
          borderWidth: 2.5,
          borderColor: '#F6C453',
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: size / 2 + 1,
          top: -2,
          width: 8,
          height: 8,
          borderRadius: 4,
          borderWidth: 2.5,
          borderColor: '#F6C453',
        }}
      />
    </View>
  );
}

/** Garland with lights for top corners / card tops. */
export function ChristmasGarland({ width = 150 }: { readonly width?: number }) {
  const noel = useNoel();
  if (!noel) return null;
  return (
    <View
      pointerEvents="none"
      style={{
        width,
        height: 26,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}
    >
      {Array.from({ length: 9 }, (_, i) => (
        <View key={i} style={{ alignItems: 'center', marginTop: Math.sin((i / 8) * Math.PI) * 8 }}>
          <View
            style={{
              width: 14,
              height: 8,
              borderRadius: 6,
              backgroundColor: i % 2 ? '#145C3A' : '#1E7A4F',
              transform: [{ rotate: `${i % 2 ? 24 : -24}deg` }],
            }}
          />
          <View
            style={{
              width: 6,
              height: 6,
              borderRadius: 3,
              marginTop: -2,
              backgroundColor: ['#F6C453', '#D92B2B', '#FFF3C4'][i % 3],
              boxShadow: '0 0 7px rgba(246,196,83,.95)',
            }}
          />
        </View>
      ))}
    </View>
  );
}

export function ChristmasWreath({ size = 54 }: { readonly size?: number }) {
  const noel = useNoel();
  if (!noel) return null;
  return (
    <View
      pointerEvents="none"
      style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
    >
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: size * 0.2,
          borderColor: '#1E7A4F',
        }}
      />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              left: size / 2 + Math.cos(a) * size * 0.4 - 3,
              top: size / 2 + Math.sin(a) * size * 0.4 - 3,
              width: 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: i % 2 ? '#D92B2B' : '#F6C453',
            }}
          />
        );
      })}
      <View style={{ position: 'absolute', top: -3, flexDirection: 'row', alignItems: 'center' }}>
        <View
          style={{
            width: size * 0.24,
            height: size * 0.16,
            borderRadius: 99,
            backgroundColor: '#D92B2B',
            transform: [{ rotate: '-24deg' }],
          }}
        />
        <View
          style={{
            width: size * 0.13,
            height: size * 0.13,
            borderRadius: 99,
            backgroundColor: '#B91C1C',
            marginHorizontal: -3,
            zIndex: 1,
          }}
        />
        <View
          style={{
            width: size * 0.24,
            height: size * 0.16,
            borderRadius: 99,
            backgroundColor: '#D92B2B',
            transform: [{ rotate: '24deg' }],
          }}
        />
      </View>
      <View
        style={{
          position: 'absolute',
          top: size * 0.1,
          width: size * 0.09,
          height: size * 0.22,
          borderRadius: 4,
          backgroundColor: '#C1272D',
          transform: [{ rotate: '14deg' }],
        }}
      />
    </View>
  );
}

/** Santa hat overlay for the green + button, like the sample. */
export function SantaHat({ size = 34 }: { readonly size?: number }) {
  const noel = useNoel();
  if (!noel) return null;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        right: -8,
        top: -14,
        width: size,
        height: size * 0.72,
        transform: [{ rotate: '18deg' }],
        zIndex: 3,
      }}
    >
      <View
        style={{
          position: 'absolute',
          left: 2,
          bottom: 6,
          width: size * 0.78,
          height: size * 0.62,
          borderTopLeftRadius: size,
          borderTopRightRadius: 6,
          backgroundColor: '#D92B2B',
          transform: [{ rotate: '-12deg' }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          width: size * 0.88,
          height: size * 0.24,
          borderRadius: 99,
          backgroundColor: '#FFFDF4',
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: 0,
          top: 2,
          width: size * 0.3,
          height: size * 0.3,
          borderRadius: 99,
          backgroundColor: '#FFFDF4',
        }}
      />
    </View>
  );
}

/** Snowman + tree for empty states, like the Diary sample. */
export function ChristmasEmptyDecor() {
  const noel = useNoel();
  if (!noel) return null;
  return (
    <View pointerEvents="none" style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 18 }}>
      <ChristmasTree scale={0.95} />
      <View style={{ alignItems: 'center' }}>
        <View
          style={{
            width: 34,
            height: 14,
            borderRadius: 7,
            backgroundColor: '#D92B2B',
            transform: [{ rotate: '-10deg' }],
            zIndex: 2,
          }}
        />
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            marginTop: -5,
            backgroundColor: '#FFFDF4',
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: '#D8EFE2',
          }}
        >
          <Text style={{ color: '#E4572E', fontSize: 13 }}>›</Text>
        </View>
        <View
          style={{
            width: 52,
            height: 46,
            borderRadius: 26,
            marginTop: -9,
            backgroundColor: '#FFFDF4',
            borderWidth: 1,
            borderColor: '#D8EFE2',
            alignItems: 'center',
            paddingTop: 8,
            gap: 5,
          }}
        >
          <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: '#17352A' }} />
          <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: '#17352A' }} />
        </View>
        <View
          style={{
            position: 'absolute',
            top: 40,
            width: 44,
            height: 10,
            borderRadius: 5,
            backgroundColor: '#D92B2B',
          }}
        />
      </View>
    </View>
  );
}

/** Blinking bulb string around the green card, like boss's light-string photo. */
function BlinkingBulb({ color, delay }: { readonly color: string; readonly delay: number }) {
  const reduce = useReducedMotion();
  const glow = useSharedValue(0.35);
  useEffect(() => {
    if (reduce) {
      glow.value = 0.9;
      return;
    }
    glow.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 420, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.25, { duration: 420, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        true,
      ),
    );
    return () => cancelAnimation(glow);
  }, [delay, glow, reduce]);
  const style = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ scale: 0.8 + glow.value * 0.45 }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          width: 7,
          height: 10,
          borderRadius: 5,
          backgroundColor: color,
          boxShadow: `0 0 10px ${color}`,
        },
        style,
      ]}
    />
  );
}

export function ChristmasLightString() {
  const noel = useNoel();
  if (!noel) return null;
  const colors = ['#F6C453', '#E4572E', '#FFF3C4', '#D92B2B'] as const;
  const top = Array.from({ length: 14 }, (_, i) => i);
  const side = Array.from({ length: 6 }, (_, i) => i);
  return (
    <View pointerEvents="none" style={{ position: 'absolute', inset: -6, zIndex: 4 }}>
      <View
        style={{
          position: 'absolute',
          left: 8,
          right: 8,
          top: 0,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        {top.map((i) => (
          <BlinkingBulb key={i} color={colors[i % colors.length] ?? '#F6C453'} delay={i * 130} />
        ))}
      </View>
      <View
        style={{
          position: 'absolute',
          left: 8,
          right: 8,
          bottom: 0,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        {top.map((i) => (
          <BlinkingBulb
            key={i}
            color={colors[(i + 2) % colors.length] ?? '#F6C453'}
            delay={i * 150 + 200}
          />
        ))}
      </View>
      <View
        style={{
          position: 'absolute',
          left: 0,
          top: 18,
          bottom: 18,
          justifyContent: 'space-between',
        }}
      >
        {side.map((i) => (
          <BlinkingBulb
            key={i}
            color={colors[(i + 1) % colors.length] ?? '#F6C453'}
            delay={i * 170}
          />
        ))}
      </View>
      <View
        style={{
          position: 'absolute',
          right: 0,
          top: 18,
          bottom: 18,
          justifyContent: 'space-between',
        }}
      >
        {side.map((i) => (
          <BlinkingBulb
            key={i}
            color={colors[(i + 3) % colors.length] ?? '#F6C453'}
            delay={i * 170 + 100}
          />
        ))}
      </View>
    </View>
  );
}

/** Christmas hero dressing exactly like boss sample: tree, cottage, gifts, snow ground, garland. */
export function ChristmasHeroDecor() {
  const noel = useNoel();
  if (!noel) return null;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', inset: 0 }}>
      {/* garland corners */}
      <View style={{ position: 'absolute', left: -6, top: -4 }}>
        <ChristmasGarland width={110} />
      </View>
      <View style={{ position: 'absolute', right: -6, top: -4 }}>
        <ChristmasGarland width={110} />
      </View>
      {/* distant pines left */}
      {[2, 24].map((left, i) => (
        <View
          key={left}
          style={{
            position: 'absolute',
            left,
            bottom: 20 + i * 8,
            width: 0,
            height: 0,
            borderLeftWidth: 15,
            borderRightWidth: 15,
            borderBottomWidth: 46,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: 'rgba(255,255,255,.32)',
          }}
        />
      ))}
      {/* cottage right edge */}
      <View style={{ position: 'absolute', right: -4, bottom: 30 }}>
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: 34,
            borderRightWidth: 34,
            borderBottomWidth: 24,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: '#FFFDF4',
          }}
        />
        <View
          style={{
            width: 52,
            height: 40,
            marginLeft: 8,
            backgroundColor: '#8A5A3B',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
          }}
        >
          <View style={{ width: 12, height: 15, borderRadius: 2, backgroundColor: '#FFD98A' }} />
          <View style={{ width: 12, height: 15, borderRadius: 2, backgroundColor: '#FFD98A' }} />
        </View>
      </View>
      {/* big lit tree behind cat */}
      <View style={{ position: 'absolute', right: 52, bottom: 14 }}>
        <ChristmasTree scale={1.12} />
      </View>
      {/* snow ground */}
      <View
        style={{
          position: 'absolute',
          left: -24,
          bottom: -26,
          width: 240,
          height: 52,
          borderRadius: 30,
          backgroundColor: 'rgba(255,255,255,.96)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: -30,
          bottom: -28,
          width: 230,
          height: 54,
          borderRadius: 30,
          backgroundColor: 'rgba(255,255,255,.96)',
        }}
      />
      {/* mid-ground pine silhouettes for depth */}
      {[150, 196].map((left, i) => (
        <View
          key={left}
          style={{
            position: 'absolute',
            left,
            bottom: 26 + i * 6,
            width: 0,
            height: 0,
            borderLeftWidth: 13,
            borderRightWidth: 13,
            borderBottomWidth: 40,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: 'rgba(20,92,58,.55)',
          }}
        />
      ))}
      {/* foreground snow drift shadow */}
      <View
        style={{
          position: 'absolute',
          left: 30,
          bottom: 2,
          width: 150,
          height: 20,
          borderRadius: 99,
          backgroundColor: 'rgba(180,220,205,.55)',
        }}
      />
      {/* gifts on snow */}
      <View style={{ position: 'absolute', right: 126, bottom: 10 }}>
        <ChristmasGift size={32} />
      </View>
      <View style={{ position: 'absolute', right: 18, bottom: 8 }}>
        <ChristmasGift size={28} color="#C1272D" />
      </View>
      {/* snowflakes */}
      {[
        [118, 20],
        [168, 38],
        [88, 56],
        [214, 24],
        [140, 74],
      ].map(([left, top], i) => (
        <Text
          key={i}
          style={{ position: 'absolute', left, top, color: 'rgba(255,255,255,.95)', fontSize: 14 }}
        >
          ✻
        </Text>
      ))}
    </View>
  );
}

/** Layered snow hills under the calendar: lantern, gifts, pines — depth like the sample. */
export function ChristmasSnowScene() {
  const noel = useNoel();
  if (!noel) return null;
  return (
    <View
      pointerEvents="none"
      style={{ height: 78, marginTop: -22, marginHorizontal: -18, overflow: 'hidden' }}
    >
      <View
        style={{
          position: 'absolute',
          left: -40,
          bottom: 8,
          width: 280,
          height: 58,
          borderRadius: 99,
          backgroundColor: '#CDE9DA',
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: -50,
          bottom: 14,
          width: 300,
          height: 62,
          borderRadius: 99,
          backgroundColor: '#DFF3EA',
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: -30,
          bottom: -26,
          width: 320,
          height: 64,
          borderRadius: 99,
          backgroundColor: '#FFFDF4',
          boxShadow: '0 -6px 18px rgba(11,61,46,.12)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: -40,
          bottom: -30,
          width: 300,
          height: 66,
          borderRadius: 99,
          backgroundColor: '#FFFFFF',
        }}
      />
      {/* lantern left */}
      <View style={{ position: 'absolute', left: 30, bottom: 22, alignItems: 'center' }}>
        <View style={{ width: 22, height: 6, borderRadius: 3, backgroundColor: '#FFFDF4' }} />
        <View
          style={{
            width: 20,
            height: 26,
            borderRadius: 5,
            backgroundColor: '#3A2C15',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View
            style={{
              width: 12,
              height: 17,
              borderRadius: 3,
              backgroundColor: '#FFD98A',
              boxShadow: '0 0 14px rgba(255,217,138,.95)',
            }}
          />
        </View>
        <View style={{ width: 16, height: 4, borderRadius: 2, backgroundColor: '#3A2C15' }} />
      </View>
      <View style={{ position: 'absolute', left: 62, bottom: 16 }}>
        <ChristmasGift size={34} />
      </View>
      <View style={{ position: 'absolute', left: 98, bottom: 14 }}>
        <ChristmasGift size={26} color="#177245" />
      </View>
      {[300, 332].map((left, i) => (
        <View
          key={left}
          style={{
            position: 'absolute',
            left,
            bottom: 18 + i * 4,
            width: 0,
            height: 0,
            borderLeftWidth: 12,
            borderRightWidth: 12,
            borderBottomWidth: 36,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: i ? '#145C3A' : '#1E7A4F',
          }}
        />
      ))}
    </View>
  );
}

/** Snow piling into mountains at the screen foot while flakes fall. */
function SnowMountains() {
  const reduce = useReducedMotion();
  const grow = useSharedValue(0.35);
  useEffect(() => {
    if (reduce) {
      grow.value = 1;
      return;
    }
    grow.value = withRepeat(
      withTiming(1, { duration: 26000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
    return () => cancelAnimation(grow);
  }, [grow, reduce]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scaleY: 0.45 + grow.value * 0.55 }],
    opacity: 0.75 + grow.value * 0.25,
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 54,
          transformOrigin: 'bottom',
        },
        style,
      ]}
    >
      <View
        style={{
          position: 'absolute',
          left: -60,
          bottom: -30,
          width: 300,
          height: 74,
          borderRadius: 99,
          backgroundColor: 'rgba(205,233,218,.9)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: -70,
          bottom: -34,
          width: 320,
          height: 80,
          borderRadius: 99,
          backgroundColor: 'rgba(223,243,234,.95)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: 60,
          bottom: -44,
          width: 280,
          height: 76,
          borderRadius: 99,
          backgroundColor: 'rgba(255,253,244,.97)',
        }}
      />
    </Animated.View>
  );
}

export function NoelSnow({ dark }: { readonly dark: boolean }) {
  const noel = useNoel();
  if (!noel) return null;
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', inset: 0, zIndex: 2, overflow: 'hidden' }}
    >
      <SnowMountains />
      {SNOWFLAKES.map(([left, top, size], index) => (
        <Snowflake
          key={index}
          left={left}
          size={size + 1}
          delay={top * 90}
          duration={6500 + (index % 7) * 1300}
          drift={8 + (index % 5) * 5}
          dark={dark}
        />
      ))}
    </View>
  );
}

function pathOf(d: string) {
  return Skia.Path.MakeFromSVGString(d) ?? Skia.Path.Make();
}

/** The orange coin-hugging cat of the sketch: upright ears, pink cheeks, closed eyes. */
export function V2Cat({
  width,
  burstKey = 0,
  openEyes = false,
  smile = false,
  crowned = false,
  waving = false,
}: {
  readonly width: number;
  readonly burstKey?: number;
  /** Open eyes (the Pro banner cat) instead of the usual closed happy eyes. */
  readonly openEyes?: boolean;
  /** A smiling open mouth (the 6.0.2 home cat) instead of the usual small mouth. */
  readonly smile?: boolean;
  /** The gold crown with pink/teal/purple gems, worn tilted (the Pro banner cat). */
  readonly crowned?: boolean;
  /** Right paw raised and waving, big open smile (the report cat); the left paw
   * stays on the coin. */
  readonly waving?: boolean;
}) {
  const { t } = useI18n();
  const noel = useNoel();
  const reduce = useReducedMotion();
  const bob = useSharedValue(0);
  const jump = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    bob.value = withRepeat(
      withSequence(
        withTiming(-4, { duration: 1300, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1300, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
    );
    return () => cancelAnimation(bob);
  }, [bob, reduce]);
  useEffect(() => {
    if (!burstKey || reduce) return;
    jump.value = withSequence(
      withSpring(-14, { damping: 7, stiffness: 260 }),
      withSpring(0, { damping: 9, stiffness: 220 }),
    );
  }, [burstKey, jump, reduce]);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: bob.value + jump.value }],
  }));
  // The waving paw swings from the shoulder (90, 102 in the 128-wide drawing).
  const wave = useSharedValue(0);
  useEffect(() => {
    if (!waving || reduce) return;
    wave.value = withRepeat(
      withSequence(
        withTiming(-0.3, { duration: 340, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.16, { duration: 340, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      true,
    );
    return () => cancelAnimation(wave);
  }, [reduce, wave, waving]);
  const waveTransform = useDerivedValue(() => [
    { translateX: 90 },
    { translateY: 102 },
    { rotate: wave.value },
    { translateX: -90 },
    { translateY: -102 },
  ]);
  const height = (width * 158) / 128;
  const font = matchFont({ fontFamily: 'System', fontSize: 17, fontWeight: '900' });
  return (
    <Animated.View style={[{ width, height }, style]} accessibilityLabel={t('v2.common.catLabel')}>
      <Canvas style={{ width, height }}>
        <Group transform={[{ scale: width / 128 }]}>
          <Oval x={26} y={141} width={76} height={14} color="rgba(124,77,2,.18)" />
          <Path
            path={pathOf('M92 126 C112 124 118 104 108 92 C118 108 112 134 94 138 Z')}
            color="#f2a93b"
          />
          <Oval x={30} y={74} width={68} height={76} color="#ffbe3d" />
          <Oval x={42} y={90} width={44} height={56} color="#fff0cf" />
          <Path path={pathOf('M34 42 L28 12 L56 28 Z')} color="#ffc93c" />
          <Path path={pathOf('M94 42 L100 12 L72 28 Z')} color="#ffc93c" />
          <Path path={pathOf('M37 36 L34 20 L49 29 Z')} color="#ffb3a7" />
          <Path path={pathOf('M91 36 L94 20 L79 29 Z')} color="#ffb3a7" />
          <Circle cx={64} cy={54} r={36} color="#ffd166" />
          <Path
            path={pathOf('M52 24 q3 7 0 12 M64 20 q3 7 0 12 M76 24 q3 7 0 12')}
            color="#e8890c"
            style="stroke"
            strokeWidth={4}
            strokeCap="round"
          />
          <Oval x={32} y={61} width={16} height={10} color="rgba(255,157,138,.8)" />
          <Oval x={80} y={61} width={16} height={10} color="rgba(255,157,138,.8)" />
          {openEyes ? (
            <>
              <Oval x={42.8} y={50.2} width={10.4} height={13.6} color="#2b1d08" />
              <Oval x={74.8} y={50.2} width={10.4} height={13.6} color="#2b1d08" />
              <Circle cx={49.8} cy={54.2} r={1.9} color="#ffffff" />
              <Circle cx={81.8} cy={54.2} r={1.9} color="#ffffff" />
              <Circle cx={46.4} cy={59.6} r={1} color="#ffffff" opacity={0.85} />
              <Circle cx={78.4} cy={59.6} r={1} color="#ffffff" opacity={0.85} />
            </>
          ) : (
            <Path
              path={pathOf('M42 54 q7 6 14 0 M72 54 q7 6 14 0')}
              color="#59360a"
              style="stroke"
              strokeWidth={3.6}
              strokeCap="round"
            />
          )}
          <Path path={pathOf('M59 63 h10 l-5 6 Z')} color="#e86a7a" />
          {waving ? (
            <>
              <Path path={pathOf('M54 69 Q64 85 74 69 Q64 76 54 69 Z')} color="#8a3b2e" />
              <Oval x={59} y={74.5} width={10} height={5.5} color="#f2789f" />
            </>
          ) : smile ? (
            <Path
              path={pathOf('M57 70 Q64 77 71 70')}
              color="#8a5a12"
              style="stroke"
              strokeWidth={2.7}
              strokeCap="round"
            />
          ) : (
            <Path
              path={pathOf('M64 69 q0 6 -7 6 M64 69 q0 6 7 6')}
              color="#8a5a12"
              style="stroke"
              strokeWidth={2.4}
              strokeCap="round"
            />
          )}
          <Path
            path={pathOf('M24 62 h16 M26 70 l14 -3 M104 62 H88 M102 70 l-14 -3')}
            color="#8a5a12"
            style="stroke"
            strokeWidth={2}
            strokeCap="round"
          />
          <Oval x={29} y={139} width={26} height={14} color="#f2a93b" />
          <Oval x={73} y={139} width={26} height={14} color="#f2a93b" />
          <Circle cx={64} cy={116} r={20} color="#ffe066" />
          <Circle cx={64} cy={116} r={20} color="#e8890c" style="stroke" strokeWidth={3} />
          <Circle cx={64} cy={116} r={15} color="#f2b705" style="stroke" strokeWidth={2} />
          <SkiaText x={58} y={122} text="đ" font={font} color="#a86e00" />
          <Oval x={31} y={96} width={22} height={32} color="#ffd166" />
          {waving ? (
            <Group transform={waveTransform}>
              <Path
                path={pathOf('M90 104 Q104 90 106 66')}
                color="#ffd166"
                style="stroke"
                strokeWidth={13}
                strokeCap="round"
              />
              <Circle cx={107} cy={58} r={11.5} color="#ffd166" />
              <Oval x={102.5} y={56.5} width={9} height={7.5} color="#ffb3a7" />
              <Oval x={98.6} y={49} width={4} height={5.4} color="#ffb3a7" />
              <Oval x={105} y={46.8} width={4} height={5.4} color="#ffb3a7" />
              <Oval x={111.4} y={49} width={4} height={5.4} color="#ffb3a7" />
            </Group>
          ) : (
            <Oval x={75} y={96} width={22} height={32} color="#ffd166" />
          )}
          {crowned && !noel ? (
            <Group
              transform={[
                { translateX: 64 },
                { translateY: 34 },
                { rotate: (-7 * Math.PI) / 180 },
                { translateX: -64 },
                { translateY: -34 },
              ]}
            >
              <Path
                path={pathOf('M40 46 L36 17 L52 31 L64 9 L76 31 L92 17 L88 46 Q64 54 40 46Z')}
                color="#fbbf24"
              />
              <Path
                path={pathOf('M40 46 L36 17 L52 31 L64 9 L76 31 L92 17 L88 46 Q64 54 40 46Z')}
                color="#b45309"
                style="stroke"
                strokeWidth={2.4}
                strokeJoin="round"
              />
              <Path
                path={pathOf('M64 9 L76 31 L88 46 Q76 50 64 50Z')}
                color="#f59e0b"
                opacity={0.55}
              />
              <Path path={pathOf('M40 46 Q64 54 88 46 L87 52 Q64 60 41 52Z')} color="#f59e0b" />
              <Path
                path={pathOf('M40 46 Q64 54 88 46 L87 52 Q64 60 41 52Z')}
                color="#b45309"
                style="stroke"
                strokeWidth={2.2}
                strokeJoin="round"
              />
              <Circle cx={36} cy={14} r={4.2} color="#fde68a" />
              <Circle cx={36} cy={14} r={4.2} color="#b45309" style="stroke" strokeWidth={2} />
              <Circle cx={64} cy={6.5} r={4.8} color="#fde68a" />
              <Circle cx={64} cy={6.5} r={4.8} color="#b45309" style="stroke" strokeWidth={2} />
              <Circle cx={92} cy={14} r={4.2} color="#fde68a" />
              <Circle cx={92} cy={14} r={4.2} color="#b45309" style="stroke" strokeWidth={2} />
              <Path path={pathOf('M64 30 L70 38 L64 47 L58 38Z')} color="#ec4899" />
              <Path
                path={pathOf('M64 30 L70 38 L64 47 L58 38Z')}
                color="#9d174d"
                style="stroke"
                strokeWidth={1.6}
                strokeJoin="round"
              />
              <Circle cx={49} cy={42} r={3.6} color="#2dd4bf" />
              <Circle cx={49} cy={42} r={3.6} color="#0f766e" style="stroke" strokeWidth={1.5} />
              <Circle cx={79} cy={42} r={3.6} color="#a855f7" />
              <Circle cx={79} cy={42} r={3.6} color="#6b21a8" style="stroke" strokeWidth={1.5} />
              <Circle cx={64} cy={53.5} r={2.2} color="#fff7e6" />
              <Circle cx={50} cy={51.5} r={1.7} color="#fff7e6" opacity={0.9} />
              <Circle cx={78} cy={51.5} r={1.7} color="#fff7e6" opacity={0.9} />
            </Group>
          ) : null}
          {noel ? (
            <Group
              transform={[
                { translateX: 64 },
                { translateY: 30 },
                { rotate: (-10 * Math.PI) / 180 },
                { translateX: -64 },
                { translateY: -30 },
              ]}
            >
              <Path
                path={pathOf('M36 34 Q44 4 78 2 Q96 2 100 16 Q84 12 76 24 Q88 28 92 34 Z')}
                color="#C1272D"
              />
              <Oval x={32} y={28} width={64} height={14} color="#FFFDF4" />
              <Circle cx={100} cy={18} r={8} color="#FFFDF4" />
            </Group>
          ) : null}
          <Path path={pathOf('M18 34 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z')} color="#f6bd60" />
          <Path
            path={pathOf(
              'M110 26 l2.4 6.4 6.4 2.4 -6.4 2.4 -2.4 6.4 -2.4 -6.4 -6.4 -2.4 6.4 -2.4 Z',
            )}
            color="#f6bd60"
          />
        </Group>
      </Canvas>
    </Animated.View>
  );
}

function Heart({ index }: { readonly index: number }) {
  const reduce = useReducedMotion();
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withTiming(1, {
      duration: reduce ? 1 : 1050 + index * 45,
      easing: Easing.out(Easing.cubic),
    });
  }, [index, progress, reduce]);
  const offsets = [-52, -34, -16, 0, 18, 36, 54, -8];
  const style = useAnimatedStyle(() => ({
    opacity:
      progress.value < 0.12 ? progress.value / 0.12 : 1 - Math.max(0, progress.value - 0.55) / 0.45,
    transform: [
      { translateX: (offsets[index] ?? 0) * progress.value },
      { translateY: -86 * progress.value },
      { scale: 0.65 + progress.value * 0.55 },
      { rotate: `${(index % 2 === 0 ? -1 : 1) * 14 * progress.value}deg` },
    ],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: '50%',
          top: '42%',
          marginLeft: -11,
          zIndex: 5,
        },
        style,
      ]}
    >
      <Symbol name="favorite" size={22} fill={1} color={index % 3 === 0 ? '#f2789f' : '#ef5d8f'} />
    </Animated.View>
  );
}

export function HeartBurst({ burstKey }: { readonly burstKey: number }) {
  if (!burstKey) return null;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', inset: 0, zIndex: 5 }}>
      {Array.from({ length: 8 }, (_, index) => (
        <Heart key={`${burstKey}-${index}`} index={index} />
      ))}
    </View>
  );
}

/** One of the sketch's twinkling sparks: fades and grows in, then out, on a 2.8 s loop. */
function Spark({
  delay,
  size,
  color,
  style,
}: {
  readonly delay: number;
  readonly size: number;
  readonly color: string;
  readonly style: Pick<ViewStyle, 'top' | 'bottom' | 'left' | 'right'>;
}) {
  const reduce = useReducedMotion();
  const tw = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    tw.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.ease) }), -1, true),
    );
    return () => cancelAnimation(tw);
  }, [delay, reduce, tw]);
  const animated = useAnimatedStyle(() => ({
    opacity: reduce ? 0.85 : tw.value,
    transform: [
      { scale: reduce ? 0.8 : 0.35 + 0.65 * tw.value },
      { rotate: `${reduce ? 0 : 35 * tw.value}deg` },
    ],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: 'absolute', width: size, height: size }, style, animated]}
    >
      <Symbol name="auto_awesome" size={size} color={color} />
    </Animated.View>
  );
}

/**
 * “Đồng hành chi tiêu cùng bạn” in the sketch's amber–orange–pink gradient: the light slides
 * across the words over 7 s each way (the gradient is 2.2× the text wide, so its window travels),
 * the line bobs gently, and three sparks twinkle around it.
 */
export function V2Slogan({
  dark,
  size = 19,
  onAmber = false,
  wrapWidth,
}: {
  readonly dark: boolean;
  readonly size?: number;
  readonly onAmber?: boolean;
  /**
   * When given and the slogan is wider than this, it wraps onto as many lines as it
   * takes (the 6.0.2 home card's big slogan); without it the slogan stays one line.
   */
  readonly wrapWidth?: number;
}) {
  const { t } = useI18n();
  const noel = useNoel();
  const reduce = useReducedMotion();
  const bob = useSharedValue(0);
  const shine = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    bob.value = withRepeat(
      withSequence(
        withTiming(-2.5, { duration: 1900, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1900, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
    );
    return () => cancelAnimation(bob);
  }, [bob, reduce]);
  useEffect(() => {
    if (reduce) {
      shine.value = 0.5;
      return;
    }
    shine.value = withRepeat(
      withTiming(1, { duration: 7000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
    return () => cancelAnimation(shine);
  }, [reduce, shine]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: bob.value }] }));
  const text = t('v2.slogan');
  const font = matchFont({ fontFamily: 'System', fontSize: size, fontWeight: '900' });
  const singleWidth = Math.ceil(font.measureText(text).width) + 8;
  // One line when it fits; otherwise greedy word wrap at the given width, so the big
  // slogan reads on two or three lines instead of sliding under the cat.
  const lines =
    wrapWidth === undefined || singleWidth <= wrapWidth
      ? [text]
      : (() => {
          const words = text.split(' ');
          const out: string[] = [];
          let current = '';
          for (const word of words) {
            const next = current === '' ? word : `${current} ${word}`;
            if (font.measureText(next).width + 8 <= wrapWidth || current === '') {
              current = next;
            } else {
              out.push(current);
              current = word;
            }
          }
          if (current !== '') out.push(current);
          return out.length === 0 ? [text] : out;
        })();
  const lineHeight = size * 1.26;
  const width = Math.max(...lines.map((line) => Math.ceil(font.measureText(line).width) + 8));
  const height =
    lines.length === 1
      ? Math.ceil(size * 1.45)
      : Math.ceil(size * 1.08 + (lines.length - 1) * lineHeight + size * 0.37);
  const stops = onAmber
    ? {
        colors: noel
          ? ['#FFFFFF', '#FFFFFF', '#FFFDF4', '#FFFFFF', '#FFFDF4', '#FFFFFF']
          : dark
            ? ['#FFF3D6', '#FFDF9E', '#FFC98F', '#FFB3C6', '#FFE9B8', '#FFF3D6']
            : ['#5C3A06', '#7A4A08', '#8A4B12', '#7C2D3E', '#6B4208', '#5C3A06'],
        positions: [0, 0.24, 0.46, 0.66, 0.84, 1],
      }
    : {
        colors: dark
          ? ['#f6bd60', '#f0a832', '#f2789f', '#f0a832', '#f6bd60']
          : ['#b96e04', '#dd8a0b', '#e86a7a', '#dd8a0b', '#b96e04'],
        positions: [0, 0.25, 0.5, 0.75, 1],
      };
  const gradientStart = useDerivedValue(() => vec(-1.2 * width * shine.value, 0), [shine, width]);
  const gradientEnd = useDerivedValue(
    () => vec(2.2 * width - 1.2 * width * shine.value, height),
    [height, shine, width],
  );
  const sparkColor =
    onAmber && noel
      ? '#F2C96B'
      : onAmber
        ? dark
          ? '#FFF7E0'
          : '#7A4A08'
        : dark
          ? '#f6bd60'
          : '#dd8a0b';
  return (
    <Animated.View
      style={[{ width, height, alignItems: lines.length === 1 ? 'center' : 'flex-start' }, style]}
      accessibilityLabel={text}
    >
      <Canvas style={{ width, height }}>
        {lines.map((line, index) => (
          <SkiaText key={line} x={4} y={size * 1.08 + index * lineHeight} text={line} font={font}>
            <LinearGradient
              start={gradientStart}
              end={gradientEnd}
              colors={stops.colors}
              positions={stops.positions}
            />
          </SkiaText>
        ))}
      </Canvas>
      <Spark delay={0} size={11} color={sparkColor} style={{ top: -9, right: 6 }} />
      <Spark delay={900} size={9} color={sparkColor} style={{ bottom: -9, right: 34 }} />
      <Spark delay={1700} size={8} color={sparkColor} style={{ top: '38%', left: -11 }} />
    </Animated.View>
  );
}

export function categoryIconName(category: CategoryRow | undefined) {
  const resolved = specForCategory(category);
  return resolved?.icon ?? (category && isSymbolName(category.icon) ? category.icon : 'grid_view');
}

export function CategoryBadge({
  spec,
  category,
  dark,
  size = 42,
}: {
  readonly spec?: V2CategorySpec | undefined;
  readonly category?: CategoryRow | undefined;
  readonly dark: boolean;
  readonly size?: number;
}) {
  const pal = useV2Pal();
  const resolved = spec ?? specForCategory(category);
  const icon =
    resolved?.icon ?? (category && isSymbolName(category.icon) ? category.icon : 'grid_view');
  const bg = resolved ? (dark ? resolved.darkBg : resolved.lightBg) : pal.amberSoft;
  const fg = resolved ? (dark ? resolved.darkFg : resolved.lightFg) : pal.amberDeep;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.34,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Symbol name={icon} size={size * 0.52} color={fg} />
    </View>
  );
}

const KEY_ROWS: readonly (readonly AmountKey[])[] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['000', '0', 'back'],
];

/** Compact 3-column numeric keypad: ~40px keys, no operators, no equals, no XÓA row. */
export function NumericKeypad({
  pal,
  onKey,
  compact = false,
}: {
  readonly pal: V2Pal;
  readonly onKey: (key: AmountKey) => void;
  /** Shorter keys (a photo above leaves less room in the sheet). */
  readonly compact?: boolean;
}) {
  const { t } = useI18n();
  return (
    <View style={{ gap: 6 }}>
      {KEY_ROWS.map((row) => (
        <View key={row.join('-')} style={{ flexDirection: 'row', gap: 6 }}>
          {row.map((key) => (
            <PressScale
              key={key}
              scaleTo={0.96}
              accessibilityRole="button"
              accessibilityLabel={key === 'back' ? t('v2.common.deleteDigit') : key}
              onPress={() => onKey(key)}
              style={{
                flex: 1,
                height: compact ? 33 : 40,
                borderRadius: 12,
                backgroundColor: pal.surface3,
                borderWidth: 1,
                borderColor: pal.line,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {key === 'back' ? (
                <Symbol name="backspace" size={21} color={pal.ink2} />
              ) : (
                <Text style={{ ...body(17, 700), color: pal.ink }}>{key}</Text>
              )}
            </PressScale>
          ))}
        </View>
      ))}
    </View>
  );
}

/** Hủy on the left, Lưu on the right — the synced bottom row of every input sheet. */
export function CancelSaveRow({
  pal,
  saveLabel,
  onCancel,
  onSave,
  saveDisabled = false,
}: {
  readonly pal: V2Pal;
  readonly saveLabel: string;
  readonly onCancel: () => void;
  readonly onSave: () => void;
  readonly saveDisabled?: boolean;
}) {
  const { t } = useI18n();
  return (
    <View style={{ flexDirection: 'row', gap: 10 }}>
      <PressScale
        scaleTo={0.97}
        accessibilityRole="button"
        onPress={onCancel}
        style={{
          flex: 1,
          height: 48,
          borderRadius: 16,
          borderWidth: 1.5,
          borderColor: pal.line,
          backgroundColor: pal.surface3,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ ...body(15.5, 800), color: pal.ink }}>{t('v2.common.cancel')}</Text>
      </PressScale>
      <PressScale
        scaleTo={0.97}
        disabled={saveDisabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: saveDisabled }}
        onPress={onSave}
        style={{
          flex: 1.6,
          height: 48,
          borderRadius: 16,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: saveDisabled ? 0.38 : 1,
          experimental_backgroundImage: pal.gradient,
          boxShadow: saveDisabled ? 'none' : '0 10px 22px rgba(185,110,4,.32)',
        }}
      >
        <Text style={{ ...body(15.5, 800), color: '#FFFFFF' }}>{saveLabel}</Text>
      </PressScale>
    </View>
  );
}
