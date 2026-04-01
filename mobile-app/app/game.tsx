import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LudoBoard } from '@/components/LudoBoard';
import { Dice } from '@/components/Dice';
import { useLudoEngine, PlayerColor } from '@/hooks/useLudoEngine';
import { Settings, Info, X, MessageCircle, Mic, Smile, RotateCcw, Play, Gift } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { cssInterop } from 'react-native-css-interop';

cssInterop(LinearGradient, { className: 'style' });
cssInterop(View, { className: 'style' });
cssInterop(Text, { className: 'style' });
cssInterop(TouchableOpacity, { className: 'style' });

const { width } = Dimensions.get('window');
const BOARD_SIZE = width - 20;

export default function GameScreen() {
  const router = useRouter();
  const { tokens, currentPlayer, diceValue, rollDice, moveToken } = useLudoEngine();
  const [rolling, setRolling] = useState(false);
  const [canRoll, setCanRoll] = useState(true);

  useEffect(() => {
    setRolling(false);
    setCanRoll(true);
  }, [currentPlayer]);

  const handleRoll = () => {
    if (!canRoll) return;
    setRolling(true);
    setCanRoll(false);
    
    setTimeout(() => {
      rollDice();
      setRolling(false);
    }, 600);
  };

  const handleTokenPress = (tokenId: number) => {
    moveToken(tokenId);
    setCanRoll(true);
  };

  const playerColors = {
    red: '#E91E63',
    green: '#4CAF50',
    yellow: '#FFC107',
    blue: '#2196F3',
  };

  const renderProfile = (color: PlayerColor, name: string, isTop: boolean) => {
    const isCurrent = currentPlayer === color;
    const isRightSide = color === 'green' || color === 'blue';
    
    return (
      <View 
        key={color}
        className={`w-[45%] ${isRightSide ? 'items-end' : 'items-start'}`}
        style={{ zIndex: isCurrent ? 50 : 1 }}
      >
        <View className={`flex-row items-center ${isRightSide ? 'flex-row-reverse' : ''}`}>
          {/* Chat Bubble / Emoji - Contextual placement */}
          {isCurrent && (
             <View 
               className="absolute bg-white p-1.5 rounded-2xl shadow-xl border border-gray-200"
               style={{ 
                 top: isTop ? 55 : -45,
                 [isRightSide ? 'right' : 'left']: 0,
                 zIndex: 100
               }}
             >
                <Smile size={24} color="#000" />
             </View>
          )}
          
          <View className="items-center">
            <View className="relative">
              <View className={`w-12 h-12 rounded-full border-2 ${isCurrent ? 'border-yellow-400 scale-110 shadow-2xl' : 'border-white/40'} overflow-hidden bg-gray-800`}>
                 <View className="w-full h-full items-center justify-center">
                    <Text className="text-white font-russo text-[8px] uppercase">{color.charAt(0)}</Text>
                 </View>
              </View>
              {/* Status icon: Gift or Chat */}
              <View className="absolute top-0 right-[-5px] bg-white rounded-full p-0.5 border border-gray-300 shadow-sm">
                 {isRightSide ? (
                   <Gift size={8} color="#D4AF37" />
                 ) : (
                   <MessageCircle size={8} color="#2196F3" />
                 )}
              </View>
            </View>
            <Text className="text-white font-chakra text-[9px] mt-1 shadow-sm font-bold">{name}</Text>
          </View>

          {/* Local Dice for current player */}
          <View className={isRightSide ? 'mr-2' : 'ml-2'}>
            <Dice
              value={isCurrent ? diceValue : 1}
              onRoll={isCurrent ? handleRoll : () => {}}
              rolling={isCurrent ? rolling : false}
              disabled={!isCurrent || !canRoll}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-premium-dark" edges={['top', 'bottom']}>
      <LinearGradient colors={['#0B0E11', '#0B0E11']} className="flex-1 px-2">
        
        {/* Header */}
        <View className="flex-row items-center justify-between py-2 px-1">
          <View className="flex-row gap-x-2">
            <TouchableOpacity className="p-1.5 bg-blue-900/40 rounded-lg border border-blue-400/20">
              <Settings size={18} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity className="p-1.5 bg-blue-900/40 rounded-lg border border-blue-400/20">
              <Info size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
          
          <View className="flex-row gap-x-4">
            <View className="items-center">
               <View className="flex-row items-center bg-black/30 px-2 py-0.5 rounded-full border border-yellow-500/30">
                  <Text className="text-yellow-400 text-[10px] font-bold">1.5K</Text>
               </View>
               <Text className="text-white text-[6px] font-chakra font-bold mt-0.5 uppercase">Winner</Text>
            </View>
            <View className="items-center">
               <View className="flex-row items-center bg-black/30 px-2 py-0.5 rounded-full border border-yellow-500/30">
                  <Text className="text-yellow-400 text-[10px] font-bold">500</Text>
               </View>
               <Text className="text-white text-[6px] font-chakra font-bold mt-0.5 uppercase">Rank 2</Text>
            </View>
          </View>

          <View className="flex-row items-center gap-x-2">
            <View className="flex-row items-center bg-black/30 px-3 py-1 rounded-full border border-purple-500/30">
              <Text className="text-white text-[10px] font-bold">10.15K</Text>
            </View>
            <TouchableOpacity className="p-1.5 bg-red-900/40 rounded-lg border border-red-400/20" onPress={() => router.back()}>
              <X size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Game Layout Area */}
        <View className="flex-1 justify-center items-center">
          
          {/* Top Profiles Container - Vertically aligned with board bases */}
          <View className="flex-row justify-between w-full px-2" style={{ width: BOARD_SIZE }}>
             {renderProfile('yellow', 'Ali Chaudhry', true)}
             {renderProfile('green', 'Handsome jut', true)}
          </View>

          {/* Main Board */}
          <View className="my-2 shadow-2xl">
             <LudoBoard tokens={tokens} onTokenPress={handleTokenPress} />
          </View>

          {/* Bottom Profiles Container - Vertically aligned with board bases */}
          <View className="flex-row justify-between w-full px-2" style={{ width: BOARD_SIZE }}>
             {renderProfile('red', 'Pradeep', false)}
             {renderProfile('blue', 'Atif', false)}
          </View>

        </View>

        {/* Bottom Controls */}
        <View className="py-4 px-2">
           <View className="flex-row items-center justify-between">
              <View className="flex-row gap-x-3">
                 <TouchableOpacity className="p-2 bg-purple-900/40 rounded-xl border border-purple-400/20">
                    <Smile size={24} color="#FFF" />
                 </TouchableOpacity>
                 <TouchableOpacity className="p-2 bg-purple-900/40 rounded-xl border border-purple-400/20">
                    <MessageCircle size={24} color="#FFF" />
                 </TouchableOpacity>
                 <TouchableOpacity className="p-2 bg-purple-900/40 rounded-xl border border-purple-400/20">
                    <Mic size={24} color="#FFF" />
                 </TouchableOpacity>
              </View>

              <TouchableOpacity className="flex-row items-center bg-green-600 px-4 py-2 rounded-xl border-2 border-white/20 shadow-lg">
                 <View className="mr-2 bg-black/20 p-1 rounded-md">
                    <Play size={12} color="#FFF" />
                 </View>
                 <View>
                    <Text className="text-white text-[8px] font-bold leading-tight">Free</Text>
                    <Text className="text-white text-[10px] font-russo leading-tight">Undo</Text>
                 </View>
                 <Text className="text-white/60 text-[8px] ml-2 font-chakra">3 SEC</Text>
              </TouchableOpacity>

              <TouchableOpacity className="p-2 bg-purple-900/40 rounded-xl border border-purple-400/20">
                 <MessageCircle size={24} color="#FFF" />
              </TouchableOpacity>
           </View>
        </View>

      </LinearGradient>
    </SafeAreaView>
  );
}
