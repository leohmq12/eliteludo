import React, { useState, useEffect } from 'react';
import { TouchableOpacity, View as DefaultView, Text as DefaultText, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View } from '@/components/Themed';
import { Settings, Play, Info, Trophy, Timer, Dice1 as Dice, Gift, Zap, Users } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { cssInterop } from 'react-native-css-interop';
import { useRouter } from 'expo-router';

cssInterop(LinearGradient, { className: 'style' });

export default function DashboardScreen() {
  const router = useRouter();
  
  // State for dynamic data (Supabase ready)
  const [userData, setUserData] = useState({
    username: "Elite Player",
    level: 1,
    currency: 0,
    currencyLabel: "Pakistani Rupees",
    ludoPassInfo: "Loading...",
    totalWins: 0
  });
  
  const [shopData, setShopData] = useState({
    eventTitle: "LOADING...",
    eventTimer: "0h 0m",
    balance: 0,
    chests: [
      { id: 1, name: "Loading", status: "locked" },
      { id: 2, name: "Loading", status: "locked" },
      { id: 3, name: "Loading", status: "locked" }
    ]
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulating initial fetch - ready for Supabase configuration later
    const timer = setTimeout(() => {
      setUserData({
        username: "Muhammad",
        level: 58,
        currency: 78,
        currencyLabel: "Pakistani Rupees",
        ludoPassInfo: "2w 4d Ludo Pass 5",
        totalWins: 124
      });
      
      setShopData({
        eventTitle: "MOVIE STARS",
        eventTimer: "2w 4d 17h",
        balance: 3001815,
        chests: [
          { id: 1, name: "Multan", status: "unlock" },
          { id: 2, name: "Karachi", status: "open" },
          { id: 3, name: "Multan", status: "unlock" }
        ]
      });
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-premium-dark" edges={['top', 'bottom']}>
      <View className="flex-1 px-4 justify-between pb-4">
        {/* Top Navigation Bar */}
        <View className="flex-row items-center justify-between py-2 bg-transparent">
          <View className="flex-row space-x-3">
            <TouchableOpacity className="p-1.5 bg-premium-accent/40 rounded-full border border-premium-gold/10">
              <Settings size={20} color="#D4AF37" />
            </TouchableOpacity>
            <TouchableOpacity className="p-1.5 bg-premium-accent/40 rounded-full border border-premium-gold/10">
              <Info size={20} color="#D4AF37" />
            </TouchableOpacity>
            <TouchableOpacity className="p-1.5 bg-premium-accent/40 rounded-full border border-premium-gold/10">
              <Play size={20} color="#D4AF37" />
            </TouchableOpacity>
          </View>

          <View className="flex-row space-x-2">
            <View className="flex-row items-center bg-premium-accent rounded-full px-2 py-1 border border-purple-500/30">
              <Timer size={14} color="#A855F7" />
              <Text className="text-white text-[9px] ml-1 font-chakra">{userData.ludoPassInfo}</Text>
            </View>
            <View className="flex-row items-center bg-premium-accent rounded-full px-2 py-1 border border-premium-gold/30">
              <Text className="text-premium-goldLight text-xs font-bold mr-1">{userData.currency}</Text>
              <Text className="text-white text-[7px] font-chakra">{userData.currencyLabel}</Text>
            </View>
          </View>
        </View>

        {/* Hero Section */}
        <View className="items-center flex-1 justify-center py-2">
          <Text className="text-premium-gold text-3xl font-russo tracking-widest shadow-lg text-center">ELITE LUDO</Text>
          <View className="flex-row space-x-4 mt-0.5">
            <Text className="text-premium-gold/60 text-[9px] font-chakra">2026 Edition</Text>
            <Text className="text-premium-gold/60 text-[9px] font-chakra">Leaderboard Ready</Text>
          </View>

          {/* Ludo Board & Pedestal Visual */}
          <View className="mt-4 items-center justify-center">
            <View className="w-52 h-52 bg-premium-accent rounded-2xl border-4 border-premium-gold/40 shadow-2xl items-center justify-center transform rotate-12">
               {/* Simplified representation of the board visual */}
               <View className="w-44 h-44 bg-premium-dark/80 rounded-lg border border-premium-gold/20 flex-wrap flex-row">
                 {[...Array(16)].map((_, i) => (
                   <View key={i} className="w-11 h-11 border-[0.5px] border-premium-gold/10" />
                 ))}
               </View>
            </View>
            
            {/* Social Invite Pill */}
            <View className="absolute bottom-[-15px] bg-premium-dark/95 px-5 py-1.5 rounded-full border border-premium-gold shadow-lg">
              <Text className="text-white text-[10px] font-chakra">
                <Text className="text-premium-goldLight">{userData.username} (Lv. {userData.level})</Text> invites you to join a Room.
              </Text>
            </View>
          </View>
        </View>

        {/* Main Action Buttons */}
        <View className="mt-4 px-4 gap-y-3">
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => router.push('/boards')}
          >
            <LinearGradient
              colors={['#4ADE80', '#166534']}
              className="rounded-xl py-3 items-center border-2 border-premium-gold/30 shadow-xl"
            >
              <Text className="text-white text-lg font-russo tracking-wider uppercase">Play 1 on 1</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#E9C55A', '#D4AF37']}
              className="rounded-xl py-3 border-2 border-premium-gold/30 shadow-xl flex-row items-center justify-center gap-x-2"
            >
            <Users size={18} color="#0B0E11" />
            <Text className="text-premium-dark text-lg font-russo tracking-wider uppercase">Multiplayer</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Secondary Actions (Leaderboards) */}
        <View className="flex-row justify-between px-2 mt-4 gap-x-3" darkColor="transparent">
          {[1, 2].map((i) => (
            <TouchableOpacity key={i} className="flex-1 bg-transparent rounded-xl p-2.5 border border-premium-gold/20 shadow-sm">
              <DefaultView className="flex-row justify-between items-start">
                <DefaultView>
                  <Text className="text-premium-goldLight text-[9px] font-russo uppercase">Weekly</Text>
                  <Text className="text-white text-[8px] font-chakra opacity-80">Leaderboard</Text>
                </DefaultView>
                <Dice size={14} color="#D4AF37" />
              </DefaultView>
              <DefaultView className="flex-row items-center mt-1.5">
                <Timer size={10} color="#D4AF37" />
                <Text className="text-premium-gold/80 text-[8px] ml-1 font-chakra">{i}d 2h 42m</Text>
              </DefaultView>
            </TouchableOpacity>
          ))}
        </View>

        {/* Shop Section */}
        <View className="mt-4" darkColor="transparent">
          <Text className="text-premium-gold text-[10px] font-russo text-center mb-1.5 tracking-[0.2em] uppercase">SHOP</Text>
          
          {/* Movie Stars Banner */}
          <LinearGradient
            colors={['#2563EB', '#1E3A8A']}
            className="rounded-t-xl p-2 flex-row justify-between items-center"
          >
            <DefaultView className="flex-row items-center">
              <Trophy size={14} color="white" />
              <Text className="text-white font-russo ml-1.5 text-[10px] tracking-tight">{shopData.eventTitle}</Text>
              <DefaultView className="flex-row items-center ml-2">
                <Timer size={10} color="#94A3B8" />
                <Text className="text-slate-400 text-[8px] ml-1 font-chakra">{shopData.eventTimer}</Text>
              </DefaultView>
            </DefaultView>
            <DefaultView className="flex-row items-center">
              <DefaultView className="w-3 h-3 rounded-full bg-premium-goldLight items-center justify-center mr-1">
                <Text className="text-[8px] font-bold">$</Text>
              </DefaultView>
              <Text className="text-premium-goldLight font-bold text-[10px]">{shopData.balance.toLocaleString()}</Text>
            </DefaultView>
          </LinearGradient>

          <View className="bg-transparent rounded-b-xl p-2 border-x border-b border-premium-gold/10" darkColor="transparent">
            {/* Shop Grid */}
            <DefaultView className="flex-row gap-x-2">
              <TouchableOpacity className="flex-1 bg-blue-900/20 rounded-lg p-1.5 items-center border border-blue-500/10">
                <Text className="text-blue-300 font-russo text-[9px] text-center">Play{"\n"}Special</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 bg-premium-gold/5 rounded-lg p-1.5 items-center border border-premium-gold/10">
                <Text className="text-premium-goldLight font-russo text-[9px] text-center">Play{"\n"}Minigames</Text>
              </TouchableOpacity>
              
              <DefaultView className="flex-[1.8] flex-row gap-x-1">
                {shopData.chests.map((chest) => (
                  <DefaultView key={chest.id} className="flex-1 bg-transparent rounded-lg p-1 items-center justify-between border border-premium-gold/5">
                    <DefaultView className="w-5 h-5 items-center justify-center">
                      <Gift size={12} color="#D4AF37" />
                    </DefaultView>
                    <DefaultView className={`rounded-[2px] px-1 ${chest.status === 'open' ? 'bg-white' : 'bg-blue-600'}`}>
                      <Text className={`text-[6px] font-bold ${chest.status === 'open' ? 'text-black' : 'text-white'} capitalize`}>{chest.status}</Text>
                    </DefaultView>
                  </DefaultView>
                ))}
              </DefaultView>
            </DefaultView>

            {/* Shop Row 2 */}
            <DefaultView className="flex-row mt-1.5 gap-x-2">
               <DefaultView className="flex-[2.5] bg-transparent rounded-lg p-1.5 flex-row border border-premium-gold/5 items-center">
                 <DefaultView className="w-8 h-8 bg-premium-gold/5 rounded-lg items-center justify-center mr-1.5">
                   <Dice size={18} color="#D4AF37" />
                 </DefaultView>
                 <DefaultView className="flex-1">
                    <Text className="text-premium-goldLight text-[8px] font-russo">Movie Stars Shop</Text>
                    <Text className="text-slate-400 text-[6px] font-chakra leading-tight mt-0.5" numberOfLines={1}>Roll the dice in the "Poolfather" streak.</Text>
                    <DefaultView className="w-full h-0.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                       <DefaultView className="w-1/3 h-full bg-premium-gold" />
                    </DefaultView>
                 </DefaultView>
               </DefaultView>
               
               <DefaultView className="flex-1 bg-transparent rounded-lg p-1 items-center justify-center border border-premium-gold/5">
                  <Gift size={14} color="#D4AF37" />
                  <DefaultView className="bg-blue-600 rounded-[2px] px-1 mt-1">
                    <Text className="text-white text-[6px] font-bold uppercase">Unlock</Text>
                  </DefaultView>
               </DefaultView>

               <TouchableOpacity className="flex-1 bg-premium-gold/5 rounded-lg p-1 items-center justify-center border border-premium-gold/10">
                  <Zap size={14} color="#D4AF37" />
                  <DefaultView className="bg-premium-gold rounded-[2px] px-1 mt-1">
                    <Text className="text-black text-[6px] font-bold uppercase">dices</Text>
                  </DefaultView>
               </TouchableOpacity>
            </DefaultView>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
