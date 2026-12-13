import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { haptics } from '../../ui/haptics';

/**
 * The day/night switch of the Giao diện row (Lucian UX/UI Prompt #447, reimplemented
 * in React Native): a sky pill where the sun slides across and becomes the moon —
 * clouds drift out, stars fade in, and the crescent is cut by a sky-coloured disc
 * sliding over the knob. The whole 72×44 pt area is the touch target; the pill
 * itself is 68×36 so it sits inside a settings row without crowding the label.
 */
const TRACK_W = 68;
const TRACK_H = 36;
const KNOB = 28;
const KNOB_X = TRACK_W - KNOB - 8; // 4 pt inset on each side

const STARS = [
  { left: 9, top: 8, size: 3 },
  { left: 18, top: 20, size: 2.4 },
  { left: 27, top: 7, size: 2 },
  { left: 13, top: 27, size: 2 },
  { left: 33, top: 24, size: 2.6 },
] as const;

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315] as const;

export function DayNightToggle({
  dark,
  label,
  onToggle,
}: {
  readonly dark: boolean;
  readonly label: string;
  readonly onToggle: (next: boolean) => void;
}) {
  const reduce = useReducedMotion();
  const progress = useSharedValue(dark ? 1 : 0);
  useEffect(() => {
    progress.value = reduce
      ? withTiming(dark ? 1 : 0, { duration: 1 })
      : withSpring(dark ? 1 : 0, { damping: 17, stiffness: 170, mass: 0.9 });
  }, [dark, progress, reduce]);

  const nightSky = useAnimatedStyle(() => ({ opacity: progress.value }));
  const clouds = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [{ translateX: interpolate(progress.value, [0, 1], [0, 14]) }],
  }));
  const stars = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: interpolate(progress.value, [0, 1], [-4, 0]) }],
  }));
  const knob = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(progress.value, [0, 1], [0, KNOB_X]) },
      { rotate: `${interpolate(progress.value, [0, 1], [0, 40])}deg` },
    ],
  }));
  const sunFace = useAnimatedStyle(() => ({ opacity: 1 - progress.value }));
  const moonFace = useAnimatedStyle(() => ({ opacity: progress.value }));
  const crescentCut = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateX: interpolate(progress.value, [0, 1], [10, 0]) }],
  }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: dark }}
      onPress={() => {
        haptics.tick();
        onToggle(!dark);
      }}
      style={{
        width: TRACK_W + 4,
        minHeight: 44,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          width: TRACK_W,
          height: TRACK_H,
          borderRadius: TRACK_H / 2,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: dark ? 'rgba(246,189,96,.35)' : 'rgba(221,138,11,.3)',
          experimental_backgroundImage: 'linear-gradient(120deg,#8ED0F8,#C4E9FB 55%,#FFE9BE)',
          boxShadow: dark ? '0 6px 16px rgba(20,27,61,.45)' : '0 6px 16px rgba(126,200,247,.4)',
        }}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              inset: 0,
              experimental_backgroundImage: 'linear-gradient(120deg,#141B3D,#232A5E 60%,#3B2E63)',
            },
            nightSky,
          ]}
        />
        <Animated.View style={[{ position: 'absolute', inset: 0 }, stars]}>
          {STARS.map((star, index) => (
            <View
              key={index}
              style={{
                position: 'absolute',
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                borderRadius: star.size / 2,
                backgroundColor: '#FDE68A',
              }}
            />
          ))}
        </Animated.View>
        <Animated.View style={[{ position: 'absolute', inset: 0 }, clouds]}>
          <View
            style={{
              position: 'absolute',
              right: 8,
              top: 7,
              width: 20,
              height: 9,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,.92)',
            }}
          />
          <View
            style={{
              position: 'absolute',
              right: 16,
              top: 20,
              width: 14,
              height: 7,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,.75)',
            }}
          />
        </Animated.View>
        <Animated.View
          style={[
            {
              position: 'absolute',
              left: 4,
              top: 4,
              width: KNOB,
              height: KNOB,
              borderRadius: KNOB / 2,
              overflow: 'hidden',
            },
            knob,
          ]}
        >
          <Animated.View
            style={[
              {
                position: 'absolute',
                inset: 0,
                borderRadius: KNOB / 2,
                experimental_backgroundImage: 'linear-gradient(140deg,#FFE066,#FFC93C 55%,#F59E0B)',
              },
              sunFace,
            ]}
          >
            {RAYS.map((deg) => (
              <View
                key={deg}
                style={{
                  position: 'absolute',
                  left: KNOB / 2 - 1,
                  top: KNOB / 2 - 1,
                  width: 2,
                  height: 2,
                  transform: [{ rotate: `${deg}deg` }, { translateY: -9.5 }],
                }}
              >
                <View
                  style={{
                    width: 2,
                    height: 4.5,
                    borderRadius: 99,
                    backgroundColor: '#F59E0B',
                    marginTop: -2,
                  }}
                />
              </View>
            ))}
          </Animated.View>
          <Animated.View
            style={[
              {
                position: 'absolute',
                inset: 0,
                borderRadius: KNOB / 2,
                backgroundColor: '#F4EFD8',
                overflow: 'hidden',
              },
              moonFace,
            ]}
          >
            <View
              style={{
                position: 'absolute',
                left: 6,
                top: 7,
                width: 5,
                height: 5,
                borderRadius: 99,
                backgroundColor: 'rgba(180,160,110,.45)',
              }}
            />
            <View
              style={{
                position: 'absolute',
                left: 13,
                top: 17,
                width: 3.6,
                height: 3.6,
                borderRadius: 99,
                backgroundColor: 'rgba(180,160,110,.4)',
              }}
            />
          </Animated.View>
          <Animated.View
            style={[
              {
                position: 'absolute',
                left: 11,
                top: -3,
                width: KNOB,
                height: KNOB,
                borderRadius: KNOB / 2,
                backgroundColor: '#232A5E',
              },
              crescentCut,
            ]}
          />
        </Animated.View>
      </View>
    </Pressable>
  );
}
