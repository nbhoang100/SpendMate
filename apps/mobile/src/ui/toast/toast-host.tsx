import {
  createContext,
  use,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AccessibilityInfo, Platform, Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FullWindowOverlay } from 'react-native-screens';

import { useHomeDark } from '../../data/home-theme';
import { V2Cat, useV2Pal } from '../../features/today/spendmate-v2-ui';
import { body } from '../type/fonts';

const SHOW_MS = 2600;
const Overlay = Platform.OS === 'ios' ? FullWindowOverlay : ReactOverlay;

function ReactOverlay({ children }: { readonly children: ReactNode }) {
  return <>{children}</>;
}

const ToastContext = createContext<
  ((text: string, holdMs?: number, tone?: 'success') => void) | null
>(null);

/**
 * Every in-app toast, Dynamic Island style (boss 13/12): a warm cream pill
 * with the orange cat slides down from the top, springs open, then slides
 * back up. One host, so every notification in the app wears the same face.
 */
export function ToastHost({ children }: { readonly children: ReactNode }) {
  const [notice, setNotice] = useState<{ text: string; tone: 'success' | undefined } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const insets = useSafeAreaInsets();
  const dark = useHomeDark();
  const pal = useV2Pal();
  const drop = useSharedValue(0);

  const hide = useCallback(() => {
    drop.value = withTiming(
      0,
      { duration: 320, easing: Easing.bezier(0.5, 0, 0.75, 0), reduceMotion: ReduceMotion.System },
      (finished) => {
        if (finished) runOnJS(setNotice)(null);
      },
    );
  }, [drop]);

  const show = useCallback(
    (text: string, holdMs = SHOW_MS, tone?: 'success') => {
      clearTimeout(timer.current);
      setNotice({ text, tone });
      AccessibilityInfo.announceForAccessibility(text);
      drop.value = 0;
      drop.value = withSpring(1, {
        damping: 17,
        stiffness: 210,
        reduceMotion: ReduceMotion.System,
      });
      timer.current = setTimeout(hide, holdMs);
    },
    [drop, hide],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: drop.value,
    transform: [{ translateY: (drop.value - 1) * 72 }, { scale: 0.82 + drop.value * 0.18 }],
  }));

  return (
    <ToastContext value={show}>
      {children}
      {notice !== null ? (
        <Overlay>
          <View
            pointerEvents="box-none"
            style={{
              position: 'absolute',
              top: insets.top + 8,
              left: 16,
              right: 16,
              alignItems: 'center',
            }}
          >
            <Animated.View style={pillStyle}>
              <Pressable
                accessibilityRole="alert"
                onPress={hide}
                style={{
                  backgroundColor: dark ? '#2A1D0E' : '#FFF6E3',
                  borderWidth: 1,
                  borderColor: pal.amber,
                  borderRadius: 999,
                  paddingLeft: 10,
                  paddingRight: 18,
                  paddingVertical: 8,
                  maxWidth: 360,
                  minHeight: 48,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 9,
                  boxShadow: '0 16px 34px rgba(120,80,10,.30)',
                }}
              >
                <V2Cat width={34} openEyes smile />
                {notice.tone === 'success' ? (
                  <Text accessible={false} style={{ color: '#1F9D62', fontSize: 16 }}>
                    ✓
                  </Text>
                ) : null}
                <Text numberOfLines={2} style={{ ...body(14, 700), flexShrink: 1, color: pal.ink }}>
                  {notice.text}
                </Text>
              </Pressable>
            </Animated.View>
          </View>
        </Overlay>
      ) : null}
    </ToastContext>
  );
}

export function useToast() {
  const show = use(ToastContext);
  if (!show) throw new Error('useToast needs a ToastHost above it');
  return show;
}
