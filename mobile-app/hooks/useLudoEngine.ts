import React, { useState } from 'react';

export type PlayerColor = 'red' | 'green' | 'yellow' | 'blue';

export interface Token {
  id: number;
  color: PlayerColor;
  position: number; // -1 for base, 0-51 for main path, 52-57 for home path, 58 for finish
  isSafe: boolean;
}

export const useLudoEngine = () => {
  const [tokens, setTokens] = useState<Token[]>(initialTokens());
  const [currentPlayer, setCurrentPlayer] = useState<PlayerColor>('red');
  const [diceValue, setDiceValue] = useState<number>(1);
  const [consecutiveSixes, setConsecutiveSixes] = useState<number>(0);

  function initialTokens(): Token[] {
    const colors: PlayerColor[] = ['red', 'green', 'yellow', 'blue'];
    let allTokens: Token[] = [];
    colors.forEach((color, colorIdx) => {
      for (let i = 0; i < 4; i++) {
        allTokens.push({ 
          id: colorIdx * 4 + i, 
          color, 
          position: -1, 
          isSafe: true 
        });
      }
    });
    return allTokens;
  }

  const rollDice = () => {
    const val = Math.floor(Math.random() * 6) + 1;
    setDiceValue(val);

    if (val === 6) {
      if (consecutiveSixes === 2) {
        // Three sixes - forfeit turn
        setConsecutiveSixes(0);
        nextTurn();
        return val;
      } else {
        setConsecutiveSixes(prev => prev + 1);
        // Player gets another roll after moving
      }
    } else {
      setConsecutiveSixes(0);
    }

    const canAnyTokenMove =
      tokens
        .filter((t) => t.color === currentPlayer)
        .some((t) => {
          if (t.position === -1) return val === 6;
          if (t.position >= 58) return false;
          return t.position + val <= 58;
        });

    if (!canAnyTokenMove) {
      setConsecutiveSixes(0);
      nextTurn();
    }
    return val;
  };

  const moveToken = (tokenId: number) => {
    setTokens(prevTokens => {
      const newTokens = [...prevTokens];
      const tokenIndex = newTokens.findIndex(t => t.id === tokenId);
      const token = newTokens[tokenIndex];

      if (token.color !== currentPlayer) return prevTokens;

      // Logic for leaving base
      if (token.position === -1) {
        if (diceValue === 6) {
          token.position = 0; // Starting position
        } else {
          return prevTokens;
        }
      } else {
        const newPos = token.position + diceValue;
        if (newPos <= 58) {
          token.position = newPos;
          checkCapture(token, newTokens);
        }
      }

      if (diceValue !== 6) {
        nextTurn();
      }
      
      return newTokens;
    });
  };

  const checkCapture = (movedToken: Token, allTokens: Token[]) => {
    // Basic capture logic: if landing on opponent and not safe zone
    if (isSafeZone(movedToken.position)) return;

    allTokens.forEach(t => {
      if (t.color !== movedToken.color && t.position === movedToken.position) {
        t.position = -1; // Send back to base
      }
    });
  };

  const isSafeZone = (pos: number) => {
    const safePositions = [0, 8, 13, 21, 26, 34, 39, 47];
    return safePositions.includes(pos);
  };

  const nextTurn = () => {
    const colors: PlayerColor[] = ['red', 'green', 'yellow', 'blue'];
    const nextIdx = (colors.indexOf(currentPlayer) + 1) % 4;
    setCurrentPlayer(colors[nextIdx]);
  };

  return {
    tokens,
    currentPlayer,
    diceValue,
    rollDice,
    moveToken,
  };
};
