import React, { useEffect, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Canvas, Circle, RoundedRect } from '@shopify/react-native-skia';

interface DiceProps {
  value: number;
  onRoll: () => void;
  rolling: boolean;
  disabled?: boolean;
}

const SIZE = 56;
const FACE_SIZE = 46;
const FACE_RADIUS = 10;
const PIP_R = 3.2;
const PIP_COLOR = '#111827';

type Pip = { x: number; y: number };

function getPips(value: number, size: number): Pip[] {
  const a = size * 0.22;
  const b = size * 0.5;
  const c = size * 0.78;
  const tl = { x: a, y: a };
  const tr = { x: c, y: a };
  const ml = { x: a, y: b };
  const mr = { x: c, y: b };
  const bl = { x: a, y: c };
  const br = { x: c, y: c };
  const mid = { x: b, y: b };

  switch (value) {
    case 1:
      return [mid];
    case 2:
      return [tl, br];
    case 3:
      return [tl, mid, br];
    case 4:
      return [tl, tr, bl, br];
    case 5:
      return [tl, tr, mid, bl, br];
    case 6:
      return [tl, ml, bl, tr, mr, br];
    default:
      return [mid];
  }
}

export const Dice: React.FC<DiceProps> = ({ value, onRoll, rolling, disabled }) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (rolling) {
      progress.value = 0;
      progress.value = withRepeat(
        withTiming(1, { duration: 560, easing: Easing.linear }),
        -1,
        false
      );
      return;
    }

    cancelAnimation(progress);
    progress.value = withTiming(0, { duration: 220, easing: Easing.out(Easing.cubic) });
  }, [progress, rolling]);

  const faceStyle = useAnimatedStyle(() => {
    const p = progress.value;
    const lift = Math.sin(p * Math.PI) * -6;
    const scale = 1 + Math.sin(p * 2 * Math.PI) * 0.06;
    const rotateX = `${p * 720}deg`;
    const rotateY = `${p * 540}deg`;

    return {
      transform: [{ perspective: 800 }, { translateY: lift }, { rotateX }, { rotateY }, { scale }],
      opacity: rolling ? 0.75 : 1,
    };
  }, [rolling]);

  const pips = useMemo(() => getPips(value, FACE_SIZE), [value]);
  const isDisabled = rolling || !!disabled;

  return (
    <Pressable onPress={onRoll} disabled={isDisabled} style={[styles.container, isDisabled && styles.disabled]}>
      <View style={styles.shell}>
        <Animated.View style={[styles.face, faceStyle]}>
          <Canvas style={styles.canvas}>
            <RoundedRect x={0} y={0} width={FACE_SIZE} height={FACE_SIZE} r={FACE_RADIUS} color="#FFFFFF" />
            {pips.map((p, idx) => (
              <Circle key={idx} cx={p.x} cy={p.y} r={PIP_R} color={PIP_COLOR} />
            ))}
          </Canvas>
        </Animated.View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SIZE,
    height: SIZE,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  shell: {
    width: FACE_SIZE,
    height: FACE_SIZE,
    borderRadius: FACE_RADIUS,
    overflow: 'hidden',
  },
  face: {
    width: FACE_SIZE,
    height: FACE_SIZE,
  },
  canvas: {
    width: FACE_SIZE,
    height: FACE_SIZE,
  },
});
