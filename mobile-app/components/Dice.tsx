import React, { useEffect, useRef, useState } from 'react';
import { TouchableOpacity, Animated, Easing, View } from 'react-native';
import { cssInterop } from 'react-native-css-interop';

cssInterop(TouchableOpacity, { className: 'style' });

interface DiceProps {
  value: number;
  onRoll: () => void;
  rolling: boolean;
  disabled?: boolean;
}

export const Dice: React.FC<DiceProps> = ({ value, onRoll, rolling, disabled }) => {
  const [spinValue] = useState(new Animated.Value(0));
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    if (rolling) {
      spinValue.setValue(0);
      loopRef.current?.stop();
      loopRef.current = Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 550,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );
      loopRef.current.start();
      intervalRef.current && clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setDisplayValue(Math.floor(Math.random() * 6) + 1);
      }, 70);
    } else {
      loopRef.current?.stop();
      Animated.spring(spinValue, {
        toValue: 0,
        friction: 4,
        useNativeDriver: true,
      }).start();
      intervalRef.current && clearInterval(intervalRef.current);
      intervalRef.current = null;
      setDisplayValue(value);
    }
    return () => {
      loopRef.current?.stop();
      intervalRef.current && clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [rolling, spinValue, value]);

  useEffect(() => {
    if (!rolling) setDisplayValue(value);
  }, [value, rolling]);

  const rotateX = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '900deg'],
  });

  const rotateY = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg'],
  });

  const lift = spinValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -6, 0],
  });

  const scale = spinValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.06, 1],
  });

  const renderDots = () => {
    const dotPositions = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8],
    };

    const currentDots = dotPositions[displayValue as keyof typeof dotPositions] || [4];

    return (
      <View className="w-10 h-10 flex-row flex-wrap items-center justify-center">
        {[...Array(9)].map((_, i) => (
          <View key={i} className="w-1/3 h-1/3 items-center justify-center p-0.5">
            {currentDots.includes(i) && (
              <View className="w-2 h-2 rounded-full bg-black/80 shadow-sm" />
            )}
          </View>
        ))}
      </View>
    );
  };

  return (
    <Animated.View
      style={{
        transform: [
          { perspective: 800 },
          { translateY: lift },
          { rotateX },
          { rotateY },
          { scale },
        ],
      }}
    >
      <TouchableOpacity
        onPress={onRoll}
        disabled={rolling || !!disabled}
        className={`w-14 h-14 bg-white rounded-xl border border-black/15 items-center justify-center shadow-2xl ${disabled ? 'opacity-40' : ''}`}
        activeOpacity={0.7}
      >
        <View className="w-12 h-12 bg-white rounded-lg items-center justify-center overflow-hidden">
          <View className="absolute top-0 left-0 right-0 h-6 bg-black/5" />
          <View className="absolute bottom-0 left-0 right-0 h-6 bg-black/10" />
          <View className="absolute inset-0 border border-black/10 rounded-lg" />
          <View style={{ opacity: rolling ? 0.3 : 1 }}>{renderDots()}</View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};
