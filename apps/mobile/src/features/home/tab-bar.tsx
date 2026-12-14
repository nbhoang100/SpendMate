import { memo, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';

import { useHomeDark } from '../../data/home-theme';
import { useI18n } from '../../i18n/i18n';
import { Symbol } from '../../ui/icons/symbol';
import { haptics } from '../../ui/haptics';
import { HOME_TABS, TAB_META, type HomeTab } from './home-tabs';
import { useNoel } from '../today/spendmate-v2-ui';

export const TabBar = memo(function TabBar({
  active,
  onSelect,
  onReselect,
}: {
  readonly active: HomeTab;
  readonly onSelect: (tab: HomeTab) => void;
  readonly onReselect: () => void;
}) {
  const { t } = useI18n();
  const dark = useHomeDark();
  const noel = useNoel();

  return (
    <View
      style={[
        styles.shadow,
        {
          backgroundColor: noel
            ? dark
              ? 'rgba(10,37,48,0.5)'
              : 'rgba(244,251,246,0.55)'
            : dark
              ? 'rgba(36,26,13,0.45)'
              : 'rgba(255,253,246,0.45)',
          shadowColor: dark ? '#000000' : '#5A4614',
        },
      ]}
    >
      <View
        style={[
          styles.glass,
          { borderColor: dark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.85)' },
        ]}
      >
        <BlurView intensity={95} tint={dark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
        <View
          style={[
            styles.tint,
            {
              backgroundColor: noel
                ? dark
                  ? 'rgba(16,51,58,0.45)'
                  : 'rgba(223,243,234,0.5)'
                : dark
                  ? 'rgba(58,42,16,0.38)'
                  : 'rgba(255,248,231,0.38)',
            },
          ]}
        />
        {noel ? (
          <>
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                left: 18,
                top: -7,
                width: 92,
                height: 16,
                borderRadius: 9,
                backgroundColor: 'rgba(255,255,255,.95)',
              }}
            />
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                right: 26,
                top: -6,
                width: 76,
                height: 14,
                borderRadius: 8,
                backgroundColor: 'rgba(255,255,255,.92)',
              }}
            />
            {[70, 150, 235].map((left, i) => (
              <View
                key={left}
                pointerEvents="none"
                style={{
                  position: 'absolute',
                  left,
                  top: 3,
                  width: 5,
                  height: 5,
                  borderRadius: 3,
                  backgroundColor: i % 2 ? '#D92B2B' : '#E9B44C',
                }}
              />
            ))}
          </>
        ) : null}
        <View pointerEvents="none" style={styles.specular} />
        <View pointerEvents="none" style={styles.specularEdge} />
        <View style={styles.tabs}>
          {HOME_TABS.map((tab) => {
            const selected = tab === active;
            const color = noel
              ? selected
                ? '#D92B2B'
                : dark
                  ? '#A9CFC2'
                  : '#5A4632'
              : selected
                ? dark
                  ? '#f6bd60'
                  : '#b96e04'
                : dark
                  ? '#C4A97A'
                  : '#7A6748';
            const label = tab === 'plan' ? t('tabs.report') : t(TAB_META[tab].label);

            return (
              <Pressable
                key={tab}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                accessibilityLabel={label}
                onPress={() => {
                  if (selected) {
                    onReselect();
                    return;
                  }
                  haptics.tick();
                  onSelect(tab);
                }}
                style={({ pressed }) => [
                  styles.tab,
                  selected && {
                    backgroundColor: noel
                      ? 'rgba(251,227,224,0.92)'
                      : dark
                        ? 'rgba(246,189,96,0.28)'
                        : 'rgba(246,189,96,0.42)',
                    borderWidth: 1,
                    borderColor: dark ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.9)',
                  },
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Symbol
                  name={TAB_META[tab].icon}
                  size={24}
                  fill={selected ? 1 : 0}
                  weight={selected ? 500 : 400}
                  color={color}
                />
                <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.label, { color }]}>
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
});

export function TabBarRow({ children }: { readonly children: ReactNode }) {
  return (
    <View pointerEvents="box-none" style={styles.row}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  shadow: {
    flex: 1,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.8)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  glass: {
    flex: 1,
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.95)',
  },
  tint: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(255,255,255,0.58)',
  },
  specular: {
    position: 'absolute',
    top: 1,
    left: 14,
    right: 14,
    height: 22,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.38)',
    opacity: 0.55,
  },
  specularEdge: {
    ...StyleSheet.absoluteFill,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.55)',
  },
  tabs: {
    flex: 1,
    flexDirection: 'row',
    padding: 4,
  },
  tab: {
    flex: 1,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  selected: {
    backgroundColor: 'rgba(120,120,128,0.12)',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
});
