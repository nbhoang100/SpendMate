import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform, Text, View } from 'react-native';
import { FullWindowOverlay } from 'react-native-screens';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useHomeDark } from '../../data/home-theme';
import { useI18n } from '../../i18n/i18n';
import { haptics } from '../../ui/haptics';
import { Symbol } from '../../ui/icons/symbol';
import { PressScale } from '../../ui/primitives/press-scale';
import { body } from '../../ui/type/fonts';
import { useV2Pal, V2Cat, type V2Pal } from '../today/spendmate-v2-ui';
import {
  authenticateDevice,
  hasBiometrics,
  isAuthInFlight,
  retryLoadAppLock,
  tryPin,
  useAppLock,
} from './app-lock';
import { mustShowLock, PIN_LENGTH } from './app-lock-model';

/** One PIN dot: pops when filled, merges to the centre on success (Lucian #480). */
function PinDot({
  pal,
  filled,
  bad,
  ok,
  mergeX,
}: {
  readonly pal: V2Pal;
  readonly filled: boolean;
  readonly bad: boolean;
  readonly ok: boolean;
  readonly mergeX: number;
}) {
  const style = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: withTiming(ok ? mergeX : 0, {
          duration: 380,
          easing: Easing.bezier(0.6, 0, 0.4, 1),
          reduceMotion: ReduceMotion.System,
        }),
      },
      {
        scale: ok
          ? withTiming(0.6, { duration: 380, reduceMotion: ReduceMotion.System })
          : filled
            ? withSequence(
                withTiming(1.45, { duration: 140, reduceMotion: ReduceMotion.System }),
                withSpring(1, { damping: 12, stiffness: 320, reduceMotion: ReduceMotion.System }),
              )
            : withTiming(1, { duration: 160, reduceMotion: ReduceMotion.System }),
      },
    ],
    opacity: withTiming(ok ? 0 : 1, { duration: 300, reduceMotion: ReduceMotion.System }),
  }));
  return (
    <Animated.View
      style={[
        {
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: bad ? pal.red : filled || ok ? pal.amber : pal.track,
        },
        style,
      ]}
    />
  );
}

const shuffledDigits = (): string[] => {
  const digits = '1234567890'.split('');
  for (let i = digits.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [digits[i], digits[j]] = [digits[j] as string, digits[i] as string];
  }
  return digits;
};

/**
 * The 4-digit PIN pad, Lucian #480 synced to the warm paper/amber UI: bouncing
 * dots, wrong PIN shakes red, correct PIN merges the dots into a check, a
 * Shuffle button re-mixes the digits, backspace bottom-right. Shared by the
 * lock screen and the Settings set/change-PIN sheet. `onComplete` may return
 * false to shake (wrong PIN / mismatch); anything else reads as accepted.
 */
export function PinPad({
  pal,
  title,
  error,
  onComplete,
  onCancel,
}: {
  readonly pal: V2Pal;
  readonly title: string;
  readonly error?: string | undefined;
  readonly onComplete: (pin: string) => Promise<boolean | void> | boolean | void;
  readonly onCancel: () => void;
}) {
  const { t } = useI18n();
  const [pin, setPin] = useState('');
  const [digits, setDigits] = useState<string[]>(shuffledDigits);
  const [phase, setPhase] = useState<'idle' | 'checking' | 'bad' | 'ok'>('idle');
  const shake = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));
  const busy = phase !== 'idle';

  const press = (key: string) => {
    if (busy) return;
    haptics.tick();
    if (key === 'back') {
      setPin((current) => current.slice(0, -1));
      return;
    }
    if (key === 'shuffle') {
      setDigits(shuffledDigits());
      return;
    }
    const next = (pin + key).slice(0, PIN_LENGTH);
    setPin(next);
    if (next.length !== PIN_LENGTH) return;
    setPhase('checking');
    void (async () => {
      const accepted = await onComplete(next);
      if (accepted === false) {
        setPhase('bad');
        haptics.tap();
        shake.value = withSequence(
          withTiming(-9, { duration: 60, reduceMotion: ReduceMotion.System }),
          withTiming(9, { duration: 90, reduceMotion: ReduceMotion.System }),
          withTiming(-9, { duration: 90, reduceMotion: ReduceMotion.System }),
          withTiming(9, { duration: 90, reduceMotion: ReduceMotion.System }),
          withTiming(0, { duration: 80, reduceMotion: ReduceMotion.System }),
        );
        setTimeout(() => {
          setPin('');
          setDigits(shuffledDigits());
          setPhase('idle');
        }, 620);
      } else {
        setPhase('ok');
        haptics.success();
        setTimeout(() => {
          setPin('');
          setPhase('idle');
        }, 900);
      }
    })();
  };
  const rows: readonly (readonly string[])[] = [
    digits.slice(0, 3),
    digits.slice(3, 6),
    digits.slice(6, 9),
  ];
  const keyStyle = {
    flex: 1,
    height: 56,
    borderRadius: 16,
    backgroundColor: pal.surface3,
    borderWidth: 1,
    borderColor: pal.line,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    opacity: busy ? 0.55 : 1,
  };
  const mergeStep = 28;
  return (
    <View style={{ gap: 18 }}>
      <Text
        accessibilityRole="header"
        style={{ ...body(20, 800), color: pal.ink, textAlign: 'center' }}
      >
        {title}
      </Text>
      <Animated.View
        accessibilityLabel={`${pin.length}/${PIN_LENGTH}`}
        style={[
          {
            flexDirection: 'row',
            gap: 14,
            justifyContent: 'center',
            alignItems: 'center',
            height: 38,
          },
          shakeStyle,
        ]}
      >
        {Array.from({ length: PIN_LENGTH }, (_, index) => (
          <PinDot
            key={index}
            pal={pal}
            filled={index < pin.length}
            bad={phase === 'bad'}
            ok={phase === 'ok'}
            mergeX={(1.5 - index) * mergeStep}
          />
        ))}
        {phase === 'ok' ? (
          <View
            style={{
              position: 'absolute',
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: '#1F9D62',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Symbol name="check" size={22} color="#FFFFFF" />
          </View>
        ) : null}
      </Animated.View>
      {error ? (
        <Text
          accessibilityRole="alert"
          style={{ ...body(13.5, 700), color: pal.red, textAlign: 'center' }}
        >
          {error}
        </Text>
      ) : null}
      <View style={{ gap: 8 }}>
        {rows.map((row) => (
          <View key={row.join('-')} style={{ flexDirection: 'row', gap: 8 }}>
            {row.map((key) => (
              <PressScale
                key={key}
                scaleTo={0.9}
                accessibilityRole="button"
                accessibilityLabel={key}
                onPress={() => press(key)}
                style={keyStyle}
              >
                <Text style={{ ...body(20, 700), color: pal.ink }}>{key}</Text>
              </PressScale>
            ))}
          </View>
        ))}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <PressScale
            scaleTo={0.9}
            accessibilityRole="button"
            accessibilityLabel="Shuffle"
            onPress={() => press('shuffle')}
            style={keyStyle}
          >
            <Symbol name="swap_horiz" size={22} color={pal.amberDeep} />
          </PressScale>
          <PressScale
            scaleTo={0.9}
            accessibilityRole="button"
            accessibilityLabel={digits[9]}
            onPress={() => press(digits[9] as string)}
            style={keyStyle}
          >
            <Text style={{ ...body(20, 700), color: pal.ink }}>{digits[9]}</Text>
          </PressScale>
          <PressScale
            scaleTo={0.9}
            accessibilityRole="button"
            accessibilityLabel={t('v2.common.deleteDigit')}
            onPress={() => press('back')}
            style={keyStyle}
          >
            <Symbol name="backspace" size={24} color={pal.ink2} />
          </PressScale>
        </View>
        <PressScale
          scaleTo={0.96}
          accessibilityRole="button"
          accessibilityLabel={t('v2.common.cancel')}
          onPress={onCancel}
          style={{ height: 44, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ ...body(15.5, 800), color: pal.ink2 }}>{t('v2.common.cancel')}</Text>
        </PressScale>
      </View>
    </View>
  );
}

/**
 * The lock gate (Stage 25, approved sketch): warm paper, the orange cat,
 * "SpendMate đang khoá", an amber Face ID button and a PIN fallback. It
 * covers the app on cold open and immediately on return from background
 * whenever the lock is on; while off it renders nothing. The plain cover
 * also hides content in the app switcher.
 */
function AppLockGateInner() {
  const { t } = useI18n();
  const dark = useHomeDark();
  const pal = useV2Pal();
  const safe = useSafeAreaInsets();
  const { loaded, loadFailed, record, on } = useAppLock();
  const [unlocked, setUnlocked] = useState(false);
  const [covered, setCovered] = useState(false);
  const [mode, setMode] = useState<'face' | 'pin'>('face');
  const [error, setError] = useState<string | undefined>(undefined);
  const promptedFor = useRef(0);
  const lockEpisode = useRef(0);
  const wasOn = useRef(false);

  // Turning the lock on in Settings must not lock the app under Boss's hands —
  // but only a real off→on flip while already loaded counts. The first load
  // arriving with the lock on is a cold open and must stay locked (this was
  // the "enabled it, reopened, no lock" bug).
  const wasLoaded = useRef(false);
  useEffect(() => {
    if (loaded && wasLoaded.current && on && !wasOn.current) setUnlocked(true);
    wasOn.current = on;
    wasLoaded.current = loaded;
  }, [on, loaded]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (!on || isAuthInFlight()) return;
      if (state === 'background') {
        lockEpisode.current += 1;
        setUnlocked(false);
        setMode('face');
        setError(undefined);
        setCovered(true);
      } else if (state === 'inactive') {
        setCovered(true);
      } else if (state === 'active') {
        setCovered(false);
      }
    });
    return () => subscription.remove();
  }, [on]);

  const unlockWithDevice = useCallback(async () => {
    const ok = await authenticateDevice({
      prompt: t('lock.authPrompt'),
      fallbackLabel: t('lock.fallback'),
      cancelLabel: t('v2.common.cancel'),
    });
    if (ok) {
      setUnlocked(true);
      setCovered(false);
      setError(undefined);
    }
    return ok;
  }, [t]);

  const showing = loaded && mustShowLock(record, unlocked);

  // Face ID asks by itself once per lock episode; the button retries.
  useEffect(() => {
    if (!showing || mode !== 'face') return;
    if (promptedFor.current === lockEpisode.current + 1) return;
    promptedFor.current = lockEpisode.current + 1;
    let live = true;
    void hasBiometrics().then((biometrics) => {
      if (live && biometrics) void unlockWithDevice();
    });
    return () => {
      live = false;
    };
  }, [showing, mode, unlockWithDevice]);

  if (!loaded) {
    // Privacy cover until the record is read; the splash normally hides this.
    return <View style={{ position: 'absolute', inset: 0, zIndex: 90, backgroundColor: pal.bg }} />;
  }
  if (loadFailed) {
    // Fail closed: never show content when the lock record could not be read.
    return (
      <View
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 90,
          backgroundColor: pal.bg,
          paddingTop: safe.top + 24,
          paddingBottom: safe.bottom + 24,
          paddingHorizontal: 28,
          justifyContent: 'center',
          gap: 22,
        }}
      >
        <View style={{ alignItems: 'center', gap: 14 }}>
          <V2Cat width={120} openEyes smile />
          <Text
            accessibilityRole="alert"
            style={{ ...body(16, 700), color: pal.ink, textAlign: 'center' }}
          >
            {t('lock.loadError')}
          </Text>
        </View>
        <PressScale
          scaleTo={0.97}
          accessibilityRole="button"
          accessibilityLabel={t('lock.retry')}
          onPress={() => void retryLoadAppLock()}
          style={{
            height: 54,
            borderRadius: 18,
            alignItems: 'center',
            justifyContent: 'center',
            experimental_backgroundImage: pal.gradient,
          }}
        >
          <Text style={{ ...body(16, 800), color: '#FFFFFF' }}>{t('lock.retry')}</Text>
        </PressScale>
      </View>
    );
  }
  if (!on) return null;
  if (!showing && !covered) return null;
  if (!showing) {
    return <View style={{ position: 'absolute', inset: 0, zIndex: 90, backgroundColor: pal.bg }} />;
  }

  const submitPin = async (pin: string): Promise<boolean> => {
    const result = await tryPin(pin);
    if (result.ok) {
      setError(undefined);
      // Let the dots merge into the check before the gate lifts.
      setTimeout(() => {
        setUnlocked(true);
        setCovered(false);
        setMode('face');
      }, 700);
      return true;
    }
    if (result.storageError) {
      setError(t('lock.storageError'));
    } else if (result.waitMs > 0) {
      setError(t('lock.pinWait', { seconds: Math.ceil(result.waitMs / 1000) }));
    } else {
      setError(t('lock.pinWrong'));
    }
    return false;
  };

  return (
    <View
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 90,
        backgroundColor: pal.bg,
        paddingTop: safe.top + 24,
        paddingBottom: safe.bottom + 24,
        paddingHorizontal: 28,
        justifyContent: 'center',
        gap: 22,
      }}
    >
      <View style={{ alignItems: 'center', gap: 14 }}>
        <V2Cat width={120} openEyes smile />
        <Text
          accessibilityRole="header"
          style={{ ...body(24, 800), color: pal.ink, textAlign: 'center' }}
        >
          {t('lock.title')}
        </Text>
      </View>
      {mode === 'face' ? (
        <View style={{ gap: 12 }}>
          <PressScale
            scaleTo={0.97}
            accessibilityRole="button"
            accessibilityLabel={t('lock.faceId')}
            onPress={() => void unlockWithDevice()}
            style={{
              height: 54,
              borderRadius: 18,
              alignItems: 'center',
              justifyContent: 'center',
              experimental_backgroundImage: pal.gradient,
              boxShadow: '0 10px 22px rgba(185,110,4,.32)',
            }}
          >
            <Text style={{ ...body(16, 800), color: '#FFFFFF' }}>{t('lock.faceId')}</Text>
          </PressScale>
          <PressScale
            scaleTo={0.97}
            accessibilityRole="button"
            accessibilityLabel={t('lock.usePin')}
            onPress={() => {
              setError(undefined);
              setMode('pin');
            }}
            style={{ height: 48, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text style={{ ...body(15.5, 800), color: pal.amberDeep }}>{t('lock.usePin')}</Text>
          </PressScale>
        </View>
      ) : (
        <View style={{ gap: 14 }}>
          <PinPad
            pal={pal}
            title={t('lock.pinTitle')}
            error={error}
            onComplete={submitPin}
            onCancel={() => {
              setError(undefined);
              setMode('face');
            }}
          />
          <PressScale
            scaleTo={0.97}
            accessibilityRole="button"
            accessibilityLabel={t('lock.useFaceId')}
            onPress={() => {
              setError(undefined);
              setMode('face');
              void unlockWithDevice();
            }}
            style={{ height: 44, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text style={{ ...body(15, 800), color: pal.amberDeep }}>{t('lock.useFaceId')}</Text>
          </PressScale>
        </View>
      )}
    </View>
  );
}

/**
 * Native modal sheets present above the root view, so the gate renders in a
 * full-window overlay on iOS — otherwise a sheet opened before backgrounding
 * would sit on top of the lock screen, readable and tappable.
 */
export function AppLockGate() {
  if (Platform.OS !== 'ios') return <AppLockGateInner />;
  return (
    <FullWindowOverlay>
      <AppLockGateInner />
    </FullWindowOverlay>
  );
}
