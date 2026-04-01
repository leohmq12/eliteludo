import React, { useMemo, useRef } from 'react';
import { View, Text, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { cssInterop } from 'react-native-css-interop';
import { useRouter } from 'expo-router';
import { ChevronLeft, Users, Info } from 'lucide-react-native';

cssInterop(LinearGradient, { className: 'style' });
cssInterop(View, { className: 'style' });
cssInterop(Text, { className: 'style' });
cssInterop(TouchableOpacity, { className: 'style' });

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.round(width * 0.72);
const CARD_SPACING = 16;
const SNAP_INTERVAL = CARD_WIDTH + CARD_SPACING;
const H_INSET = Math.max(0, (width - CARD_WIDTH) / 2);

type BoardItem = {
  id: string;
  title: string;
  prizeLabel: string;
  entryLabel: string;
  playersOnline: number;
  accent: string;
};

export default function BoardsScreen() {
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();

  const boards = useMemo<BoardItem[]>(
    () => [
      { id: 'london', title: 'London', prizeLabel: 'Prize: 250K', entryLabel: 'Entry fee: 50K', playersOnline: 624, accent: '#2563EB' },
      { id: 'dublin', title: 'Dublin', prizeLabel: 'Prize: 500K', entryLabel: 'Entry fee: 100K', playersOnline: 548, accent: '#7C3AED' },
      { id: 'karachi', title: 'Karachi', prizeLabel: 'Prize: 1M', entryLabel: 'Entry fee: 200K', playersOnline: 532, accent: '#16A34A' },
      { id: 'mumbai', title: 'Mumbai', prizeLabel: 'Prize: 2M', entryLabel: 'Entry fee: 400K', playersOnline: 489, accent: '#F97316' },
      { id: 'rome', title: 'Rome', prizeLabel: 'Prize: 4M', entryLabel: 'Entry fee: 800K', playersOnline: 413, accent: '#D4AF37' },
    ],
    []
  );

  return (
    <SafeAreaView className="flex-1 bg-premium-dark" edges={[]}>
      <View className="flex-1 bg-premium-dark">
        <View className="absolute left-0 right-0 px-4" style={{ top: insets.top + 10, zIndex: 10 }}>
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.back()}
              className="p-2 bg-black/30 rounded-full border border-premium-gold/10"
            >
              <ChevronLeft size={20} color="#D4AF37" />
            </TouchableOpacity>
            <View className="items-center">
              <Text className="text-premium-gold text-[14px] font-russo tracking-wider uppercase">Choose Board</Text>
              <Text className="text-white/70 text-[9px] font-chakra mt-0.5">Swipe to select, tap Join</Text>
            </View>
            <View className="w-10" />
          </View>
        </View>

        <View
          className="absolute left-0 right-0 px-4"
          style={{ bottom: insets.bottom + 12, zIndex: 10 }}
        >
          <View className="bg-black/30 rounded-xl border border-premium-gold/10 px-4 py-3">
            <Text className="text-white text-[10px] font-chakra">
              Higher boards have higher prizes and entry fees. Make sure your balance covers the entry fee.
            </Text>
          </View>
        </View>

        <View
          className="flex-1 justify-center"
          style={{ paddingTop: insets.top + 84, paddingBottom: insets.bottom + 96 }}
        >
          <Animated.FlatList
            horizontal
            data={boards}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            snapToInterval={SNAP_INTERVAL}
            decelerationRate="fast"
            bounces={false}
            contentContainerStyle={{ paddingHorizontal: H_INSET }}
            onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: true })}
            scrollEventThrottle={16}
            renderItem={({ item, index }) => {
              const inputRange = [(index - 1) * SNAP_INTERVAL, index * SNAP_INTERVAL, (index + 1) * SNAP_INTERVAL];
              const scale = scrollX.interpolate({
                inputRange,
                outputRange: [0.92, 1, 0.92],
                extrapolate: 'clamp',
              });
              const opacity = scrollX.interpolate({
                inputRange,
                outputRange: [0.7, 1, 0.7],
                extrapolate: 'clamp',
              });

              return (
                <Animated.View
                  style={{
                    width: CARD_WIDTH,
                    marginRight: index === boards.length - 1 ? 0 : CARD_SPACING,
                    transform: [{ scale }],
                    opacity,
                  }}
                >
                  <View className="rounded-2xl overflow-hidden border-2 border-premium-gold/20 shadow-2xl bg-[#10131A]">
                    <View className="p-4 pb-0">
                      <View className="flex-row gap-x-3">
                        <View className="flex-1 h-24 rounded-xl overflow-hidden border border-white/10">
                          <LinearGradient colors={[`${item.accent}FF`, '#0B0E11']} className="flex-1 justify-end p-3">
                            <Text className="text-white text-[16px] font-russo tracking-wider uppercase">{item.title}</Text>
                            <Text className="text-white/80 text-[9px] font-chakra mt-0.5">Elite Arena</Text>
                          </LinearGradient>
                        </View>
                        <View className="w-[78px] h-24 rounded-xl overflow-hidden border border-white/10 bg-black/40 items-center justify-center">
                          <View className="w-12 h-12 rounded-full border-2 border-premium-gold/35 bg-black/20" />
                          <Text className="text-white/75 text-[8px] font-chakra mt-1">Reward</Text>
                        </View>
                      </View>
                    </View>

                    <View className="px-4 py-4">
                      <View className="items-center">
                        <Text className="text-white text-[22px] font-russo tracking-wider">{item.prizeLabel}</Text>
                      </View>

                      <View className="mt-3 items-center">
                        <View className="flex-row items-center bg-black/30 px-3 py-1.5 rounded-full border border-white/10">
                          <Users size={14} color="#D4AF37" />
                          <Text className="text-white text-[10px] font-chakra ml-2">Players Online: {item.playersOnline}</Text>
                        </View>
                      </View>

                      <View className="mt-3 items-center">
                        <Text className="text-white/85 text-[13px] font-russo tracking-wide">{item.entryLabel}</Text>
                      </View>

                      <View className="mt-4 flex-row items-center justify-between">
                        <TouchableOpacity
                          activeOpacity={0.85}
                          className="w-10 h-10 rounded-xl items-center justify-center bg-blue-600/90 border border-white/10"
                        >
                          <Info size={18} color="#FFFFFF" />
                        </TouchableOpacity>

                        <TouchableOpacity
                          activeOpacity={0.85}
                          onPress={() => router.push('/game')}
                          className="flex-1 ml-3"
                        >
                          <LinearGradient
                            colors={['#4ADE80', '#166534']}
                            className="rounded-xl py-3 items-center border-2 border-premium-gold/25 shadow-xl"
                          >
                            <Text className="text-white text-[14px] font-russo tracking-wider uppercase">Join</Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </Animated.View>
              );
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
