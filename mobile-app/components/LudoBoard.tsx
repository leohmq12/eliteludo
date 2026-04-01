import React from 'react';
import { View, Dimensions, TouchableOpacity } from 'react-native';
import { cssInterop } from 'react-native-css-interop';
import { Star, Crown } from 'lucide-react-native';

cssInterop(Star, { className: 'style' });
cssInterop(Crown, { className: 'style' });
cssInterop(View, { className: 'style' });
cssInterop(TouchableOpacity, { className: 'style' });

const { width } = Dimensions.get('window');
const BOARD_SIZE = width - 20;
const CELL_SIZE = BOARD_SIZE / 15;

interface LudoBoardProps {
  onCellPress?: (index: number) => void;
  tokens: any[];
  onTokenPress: (tokenId: number) => void;
}

export const LudoBoard: React.FC<LudoBoardProps> = ({ tokens, onTokenPress }) => {
  const renderBase = (color: string, position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right') => {
    const baseColors = {
      red: 'bg-[#FF5252]',
      green: '#4CAF50',
      yellow: 'bg-[#FFC107]',
      blue: 'bg-[#2196F3]',
    };
    
    const isGreen = color === 'green';

    return (
      <View 
        className={`absolute w-[40%] h-[40%] ${isGreen ? '' : baseColors[color as keyof typeof baseColors]} border-4 border-black/20 rounded-3xl items-center justify-center`}
        style={{
          top: position.includes('top') ? 0 : undefined,
          bottom: position.includes('bottom') ? 0 : undefined,
          left: position.includes('left') ? 0 : undefined,
          right: position.includes('right') ? 0 : undefined,
          backgroundColor: isGreen ? '#4CAF50' : undefined
        }}
      >
        <View className="w-[80%] h-[80%] bg-black/10 rounded-2xl flex-row flex-wrap p-2 items-center justify-center">
          {[0, 1, 2, 3].map((i) => {
            const token = tokens.find(t => t.color === color && t.position === -1 && tokens.indexOf(t) % 4 === i);
            return (
              <View key={i} className="w-1/2 h-1/2 p-1 items-center justify-center">
                {token && (
                  <TouchableOpacity 
                    onPress={() => onTokenPress(token.id)}
                    className="w-full h-full bg-white rounded-full border-2 border-black/20 shadow-xl items-center justify-center"
                    style={{ backgroundColor: isGreen ? '#4CAF50' : baseColors[color as keyof typeof baseColors].replace('bg-[', '').replace(']', '') }}
                  >
                     <View className="w-full h-full rounded-full border-b-4 border-black/20 items-center justify-center">
                        <Crown size={12} color="#FFF" fill="#FFF" />
                     </View>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const renderPathCell = (row: number, col: number) => {
    const isPath = (row >= 6 && row <= 8) || (col >= 6 && col <= 8);
    const isCenter = row >= 6 && row <= 8 && col >= 6 && col <= 8;
    
    if (isCenter) return null;
    if (!isPath) return null;

    let bgColor = 'bg-white';
    let isSafe = false;

    // Define special cells
    if (row === 13 && col === 6) { bgColor = 'bg-[#FF5252]'; isSafe = true; }
    if (row === 7 && col >= 1 && col <= 5) { bgColor = 'bg-[#FF5252]'; }
    
    if (row === 6 && col === 1) { bgColor = 'bg-[#4CAF50]'; isSafe = true; }
    if (col === 7 && row >= 1 && row <= 5) { bgColor = 'bg-[#4CAF50]'; }

    if (row === 1 && col === 8) { bgColor = 'bg-[#FFC107]'; isSafe = true; }
    if (row === 7 && col >= 9 && col <= 13) { bgColor = 'bg-[#FFC107]'; }

    if (row === 8 && col === 13) { bgColor = 'bg-[#2196F3]'; isSafe = true; }
    if (col === 7 && row >= 9 && row <= 13) { bgColor = 'bg-[#2196F3]'; }

    const safeSpots = [[6, 2], [2, 8], [8, 12], [12, 6]];
    if (safeSpots.some(([r, c]) => r === row && c === col)) {
        isSafe = true;
    }

    return (
      <View 
        key={`${row}-${col}`}
        className={`border-[0.2px] border-gray-300 ${bgColor} items-center justify-center`}
        style={{
          position: 'absolute',
          top: row * CELL_SIZE,
          left: col * CELL_SIZE,
          width: CELL_SIZE,
          height: CELL_SIZE,
        }}
      >
        {isSafe && <Star size={CELL_SIZE * 0.5} color="#000" fill="#000" opacity={0.1} />}
      </View>
    );
  };

  return (
    <View 
      className="bg-white rounded-3xl overflow-hidden self-center border-[8px] border-[#D84315] shadow-2xl"
      style={{ width: BOARD_SIZE, height: BOARD_SIZE }}
    >
      {/* Grid Paths */}
      {[...Array(15)].map((_, r) => 
        [...Array(15)].map((_, c) => renderPathCell(r, c))
      )}

      {/* Player Bases */}
      {renderBase('green', 'top-right')}
      {renderBase('yellow', 'top-left')}
      {renderBase('red', 'bottom-left')}
      {renderBase('blue', 'bottom-right')}

      {/* Center Home */}
      <View 
        className="absolute w-[20%] h-[20%] bg-white items-center justify-center overflow-hidden"
        style={{ top: '40%', left: '40%' }}
      >
        <View className="flex-row flex-wrap w-full h-full">
           <View className="w-1/2 h-1/2 bg-[#4CAF50]" />
           <View className="w-1/2 h-1/2 bg-[#FFC107]" />
           <View className="w-1/2 h-1/2 bg-[#FF5252]" />
           <View className="w-1/2 h-1/2 bg-[#2196F3]" />
        </View>
        <View className="absolute bg-white p-1 rounded-full border border-gray-200">
           <Star size={BOARD_SIZE * 0.08} color="#FFD700" fill="#FFD700" />
        </View>
      </View>
    </View>
  );
};
