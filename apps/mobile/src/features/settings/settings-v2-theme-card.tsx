import { Text, View } from 'react-native';

import type { ThemeId } from '@6pm/theme';

import { useI18n } from '../../i18n/i18n';
import { Symbol } from '../../ui/icons/symbol';
import { PressScale } from '../../ui/primitives/press-scale';
import { body } from '../../ui/type/fonts';
import { V2Cat, type V2Pal } from '../today/spendmate-v2-ui';

/** The Giáng sinh tile scene: purple night, crescent moon, snowy cottages, pines — the Đêm Giáng sinh frame. */
function NoelScene() {
  return (
    <View style={{ flex: 1, backgroundColor: '#3B2A6B', overflow: 'hidden' }}>
      {/* stars + snow */}
      {[
        [10, 12],
        [26, 8],
        [44, 16],
        [62, 9],
        [80, 18],
        [18, 30],
        [70, 32],
        [90, 40],
      ].map(([left, top], index) => (
        <View
          key={index}
          style={{
            position: 'absolute',
            left: `${left}%`,
            top: `${top}%`,
            width: 3,
            height: 3,
            borderRadius: 3,
            backgroundColor: 'rgba(255,247,224,.9)',
          }}
        />
      ))}
      {/* crescent moon */}
      <View
        style={{
          position: 'absolute',
          right: 14,
          top: 10,
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: '#F2C96B',
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: 22,
          top: 7,
          width: 20,
          height: 20,
          borderRadius: 10,
          backgroundColor: '#3B2A6B',
        }}
      />
      {/* Christmas tree */}
      <View style={{ position: 'absolute', left: 12, bottom: 26, alignItems: 'center' }}>
        <Symbol name="star" size={18} fill={1} color="#F2C96B" />
        {[34, 48, 62].map((width, index) => (
          <View
            key={width}
            style={{
              width: 0,
              height: 0,
              marginTop: index === 0 ? -2 : -12,
              borderLeftWidth: width / 2,
              borderRightWidth: width / 2,
              borderBottomWidth: 30,
              borderLeftColor: 'transparent',
              borderRightColor: 'transparent',
              borderBottomColor: index === 1 ? '#1E5B43' : '#17452F',
            }}
          />
        ))}
        <View style={{ width: 8, height: 10, backgroundColor: '#6B4226' }} />
      </View>
      {/* tree lights */}
      {[
        [24, 62],
        [38, 78],
        [20, 94],
        [44, 102],
        [30, 116],
      ].map(([left, top], index) => (
        <View
          key={index}
          style={{
            position: 'absolute',
            left,
            top,
            width: 5,
            height: 5,
            borderRadius: 5,
            backgroundColor: index % 2 ? '#E9B44C' : '#E4572E',
          }}
        />
      ))}
      {/* cottage */}
      <View style={{ position: 'absolute', right: 10, bottom: 34 }}>
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: 30,
            borderRightWidth: 30,
            borderBottomWidth: 22,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: '#FFFDF4',
          }}
        />
        <View
          style={{
            width: 46,
            height: 36,
            marginLeft: 7,
            backgroundColor: '#E8DCC2',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
          }}
        >
          <View style={{ width: 11, height: 13, borderRadius: 2, backgroundColor: '#F2C96B' }} />
          <View style={{ width: 11, height: 13, borderRadius: 2, backgroundColor: '#F2C96B' }} />
        </View>
      </View>
      {/* snowman */}
      <View style={{ position: 'absolute', left: '42%', bottom: 18, alignItems: 'center' }}>
        <View
          style={{
            width: 30,
            height: 12,
            borderRadius: 6,
            backgroundColor: '#C1272D',
            transform: [{ rotate: '-8deg' }],
            zIndex: 2,
          }}
        />
        <View
          style={{
            width: 34,
            height: 34,
            borderRadius: 17,
            marginTop: -4,
            backgroundColor: '#FFFDF4',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 11, color: '#E4572E' }}>›</Text>
        </View>
        <View
          style={{
            width: 46,
            height: 40,
            borderRadius: 23,
            marginTop: -8,
            backgroundColor: '#FFFDF4',
            alignItems: 'center',
            paddingTop: 6,
            gap: 4,
          }}
        >
          <View style={{ width: 5, height: 5, borderRadius: 5, backgroundColor: '#17352A' }} />
          <View style={{ width: 5, height: 5, borderRadius: 5, backgroundColor: '#17352A' }} />
        </View>
        <View
          style={{
            position: 'absolute',
            top: 34,
            width: 40,
            height: 9,
            borderRadius: 5,
            backgroundColor: '#C1272D',
          }}
        />
      </View>
      {/* second snowy cottage + pines */}
      <View style={{ position: 'absolute', left: 8, bottom: 30 }}>
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: 24,
            borderRightWidth: 24,
            borderBottomWidth: 18,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: '#FFFDF4',
          }}
        />
        <View
          style={{
            width: 36,
            height: 28,
            marginLeft: 6,
            backgroundColor: '#D9C7E8',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View style={{ width: 10, height: 12, borderRadius: 2, backgroundColor: '#F2C96B' }} />
        </View>
      </View>
      {[86, 108].map((left) => (
        <View
          key={left}
          style={{
            position: 'absolute',
            left,
            bottom: 34,
            width: 0,
            height: 0,
            borderLeftWidth: 10,
            borderRightWidth: 10,
            borderBottomWidth: 30,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: '#2E5B4F',
          }}
        />
      ))}
      {/* snow ground + gifts */}
      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 24,
          backgroundColor: '#FFFDF4',
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: 14,
          bottom: 8,
          width: 22,
          height: 18,
          borderRadius: 3,
          backgroundColor: '#C1272D',
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: 16,
          bottom: 8,
          width: 18,
          height: 15,
          borderRadius: 3,
          backgroundColor: '#1E5B43',
        }}
      />
      <Text
        style={{
          position: 'absolute',
          left: 12,
          top: 10,
          ...body(17, 800),
          color: '#FFF7E0',
        }}
      >
        Giáng sinh
      </Text>
    </View>
  );
}

/** The default tile scene: warm paper, amber hero, the orange cat. */
function DefaultScene() {
  return (
    <View style={{ flex: 1, backgroundColor: '#FAF5EC', overflow: 'hidden', padding: 12 }}>
      <Text style={{ ...body(13, 800), color: '#2B1D08' }}>
        Spend<Text style={{ color: '#dd8a0b' }}>Mate</Text>
      </Text>
      <View
        style={{
          marginTop: 10,
          borderRadius: 16,
          padding: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          experimental_backgroundImage: 'linear-gradient(140deg,#eda427,#dd8a0b 55%,#b96e04)',
        }}
      >
        <Text style={{ ...body(12, 800), color: '#5C3A06', lineHeight: 16 }}>
          Đồng hành{'\n'}chi tiêu
        </Text>
        <V2Cat width={44} openEyes smile />
      </View>
      <View
        style={{
          marginTop: 10,
          borderRadius: 13,
          backgroundColor: '#FFFDF6',
          borderWidth: 1,
          borderColor: '#EADFC6',
          padding: 10,
          gap: 7,
        }}
      >
        <View style={{ height: 6, width: '62%', borderRadius: 99, backgroundColor: '#EADFC6' }} />
        <View style={{ height: 6, width: '44%', borderRadius: 99, backgroundColor: '#F1E7D2' }} />
      </View>
    </View>
  );
}

/**
 * One selectable theme tile, square like its neighbour: Mặc định (warm paper) or
 * Giáng sinh (the illustrated Christmas night). Tapping wears it across the whole app.
 */
export function ThemeTile({
  pal,
  look,
  selected,
  onPress,
}: {
  readonly pal: V2Pal;
  readonly look: ThemeId;
  readonly selected: boolean;
  readonly onPress: () => void;
}) {
  const { t } = useI18n();
  const name = t(look === 'noel' ? 'v2.settings.theme.noel' : 'v2.settings.theme.default');
  return (
    <PressScale
      scaleTo={0.97}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={name}
      onPress={onPress}
      style={{
        borderWidth: selected ? 2.5 : 1,
        borderColor: selected ? pal.amber : pal.line,
        backgroundColor: pal.surface,
        borderRadius: 22,
        padding: 8,
        boxShadow: pal.shadow,
      }}
    >
      <View style={{ aspectRatio: 1, borderRadius: 16, overflow: 'hidden' }}>
        {look === 'noel' ? <NoelScene /> : <DefaultScene />}
        {selected ? (
          <View
            style={{
              position: 'absolute',
              right: 8,
              top: 8,
              width: 26,
              height: 26,
              borderRadius: 13,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: pal.amber,
            }}
          >
            <Symbol name="check" size={16} color="#FFFFFF" />
          </View>
        ) : null}
      </View>
      <Text
        numberOfLines={1}
        style={{
          ...body(14.5, 800),
          color: pal.ink,
          paddingHorizontal: 4,
          paddingTop: 9,
          paddingBottom: 3,
        }}
      >
        {name}
      </Text>
    </PressScale>
  );
}

/** Tết 2027 tile: red/gold lantern scene, disabled — Đang cập nhật (boss, 2026-12-14). */
export function TetThemeTile({ pal }: { readonly pal: V2Pal }) {
  const { t } = useI18n();
  return (
    <View
      accessibilityRole="button"
      accessibilityState={{ disabled: true }}
      accessibilityLabel={`${t('v2.settings.theme.tet')} — ${t('v2.settings.theme.updating')}`}
      style={{
        borderWidth: 1,
        borderColor: pal.line,
        backgroundColor: pal.surface,
        borderRadius: 22,
        padding: 8,
        boxShadow: pal.shadow,
        opacity: 0.82,
      }}
    >
      <View
        style={{ aspectRatio: 1, borderRadius: 16, overflow: 'hidden', backgroundColor: '#8F1D22' }}
      >
        <View
          style={{
            position: 'absolute',
            inset: 0,
            experimental_backgroundImage: 'linear-gradient(160deg,#B4232A,#7A1420)',
          }}
        />
        {[18, 46, 74].map((left, i) => (
          <View
            key={left}
            style={{ position: 'absolute', left: `${left}%`, top: 0, alignItems: 'center' }}
          >
            <View style={{ width: 2, height: 16 + i * 8, backgroundColor: '#F2C96B' }} />
            <View
              style={{
                width: 30,
                height: 24,
                borderRadius: 12,
                backgroundColor: '#D92B2B',
                borderWidth: 2,
                borderColor: '#F2C96B',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ ...body(11, 800), color: '#FFE9A8' }}>福</Text>
            </View>
            <View style={{ width: 2, height: 12, backgroundColor: '#F2C96B' }} />
          </View>
        ))}
        <Text
          style={{ position: 'absolute', left: 12, bottom: 34, ...body(17, 800), color: '#FFE9A8' }}
        >
          {t('v2.settings.theme.tet')}
        </Text>
        <View
          style={{
            position: 'absolute',
            left: 12,
            bottom: 10,
            borderRadius: 999,
            paddingHorizontal: 10,
            paddingVertical: 4,
            backgroundColor: 'rgba(0,0,0,.35)',
          }}
        >
          <Text style={{ ...body(11, 800), color: '#FFF3C4' }}>
            {t('v2.settings.theme.updating')}
          </Text>
        </View>
        {[
          [12, 70],
          [84, 64],
          [64, 86],
        ].map(([left, top], i) => (
          <View
            key={i}
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: 7,
              height: 7,
              borderRadius: 4,
              backgroundColor: '#F6C453',
            }}
          />
        ))}
      </View>
      <Text
        numberOfLines={1}
        style={{
          ...body(14.5, 800),
          color: pal.ink,
          paddingHorizontal: 4,
          paddingTop: 9,
          paddingBottom: 3,
        }}
      >
        {t('v2.settings.theme.tet')}
      </Text>
    </View>
  );
}
