import { useMemo, useReducer } from 'react';

export type PlayerColor = 'red' | 'green' | 'yellow' | 'blue';

export interface Token {
  id: number;
  color: PlayerColor;
  position: number; // -1 for base, 0-51 for main path, 52-57 for home path, 58 for finish
  isSafe: boolean;
}

type Phase = 'await_roll' | 'await_move';

type State = {
  tokens: Token[];
  currentPlayer: PlayerColor;
  diceValue: number;
  phase: Phase;
  consecutiveSixes: number;
};

type Action =
  | { type: 'ROLL'; value: number }
  | { type: 'MOVE_TOKEN'; tokenId: number }
  | { type: 'RESET' };

export const useLudoEngine = () => {
  const initialTokens = useMemo(() => {
    const colors: PlayerColor[] = ['red', 'green', 'yellow', 'blue'];
    const allTokens: Token[] = [];
    colors.forEach((color, colorIdx) => {
      for (let i = 0; i < 4; i++) {
        allTokens.push({
          id: colorIdx * 4 + i,
          color,
          position: -1,
          isSafe: true,
        });
      }
    });
    return allTokens;
  }, []);

  const colors: PlayerColor[] = ['red', 'green', 'yellow', 'blue'];

  const isSafeZone = (pos: number) => {
    const safePositions = [0, 8, 13, 21, 26, 34, 39, 47];
    return safePositions.includes(pos);
  };

  const canTokenMove = (token: Token, diceValue: number) => {
    if (token.position === -1) return diceValue === 6;
    if (token.position >= 58) return false;
    return token.position + diceValue <= 58;
  };

  const checkCapture = (movedToken: Token, allTokens: Token[]) => {
    if (isSafeZone(movedToken.position)) return;
    allTokens.forEach((t) => {
      if (t.color !== movedToken.color && t.position === movedToken.position) {
        t.position = -1;
      }
    });
  };

  const nextPlayer = (player: PlayerColor) => {
    const nextIdx = (colors.indexOf(player) + 1) % colors.length;
    return colors[nextIdx];
  };

  const reducer = (state: State, action: Action): State => {
    switch (action.type) {
      case 'RESET':
        return {
          tokens: initialTokens,
          currentPlayer: 'red',
          diceValue: 1,
          phase: 'await_roll',
          consecutiveSixes: 0,
        };

      case 'ROLL': {
        if (state.phase !== 'await_roll') return state;

        const val = action.value;

        if (val === 6 && state.consecutiveSixes === 2) {
          return {
            ...state,
            diceValue: val,
            phase: 'await_roll',
            consecutiveSixes: 0,
            currentPlayer: nextPlayer(state.currentPlayer),
          };
        }

        const consecutiveSixes = val === 6 ? state.consecutiveSixes + 1 : 0;

        const canAnyTokenMove = state.tokens
          .filter((t) => t.color === state.currentPlayer)
          .some((t) => canTokenMove(t, val));

        if (!canAnyTokenMove) {
          return {
            ...state,
            diceValue: val,
            phase: 'await_roll',
            consecutiveSixes: 0,
            currentPlayer: nextPlayer(state.currentPlayer),
          };
        }

        return {
          ...state,
          diceValue: val,
          phase: 'await_move',
          consecutiveSixes,
        };
      }

      case 'MOVE_TOKEN': {
        if (state.phase !== 'await_move') return state;

        const tokenIndex = state.tokens.findIndex((t) => t.id === action.tokenId);
        if (tokenIndex === -1) return state;
        const token = state.tokens[tokenIndex];
        if (token.color !== state.currentPlayer) return state;
        if (!canTokenMove(token, state.diceValue)) return state;

        const newTokens = state.tokens.map((t) => ({ ...t }));
        const movedToken = newTokens[tokenIndex];

        if (movedToken.position === -1) {
          movedToken.position = 0;
        } else {
          movedToken.position = movedToken.position + state.diceValue;
        }

        checkCapture(movedToken, newTokens);

        if (state.diceValue === 6) {
          return {
            ...state,
            tokens: newTokens,
            phase: 'await_roll',
          };
        }

        return {
          ...state,
          tokens: newTokens,
          phase: 'await_roll',
          consecutiveSixes: 0,
          currentPlayer: nextPlayer(state.currentPlayer),
        };
      }

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    tokens: initialTokens,
    currentPlayer: 'red' as PlayerColor,
    diceValue: 1,
    phase: 'await_roll' as const,
    consecutiveSixes: 0,
  }));

  const rollDice = () => {
    const value = Math.floor(Math.random() * 6) + 1;
    dispatch({ type: 'ROLL', value });
    return value;
  };

  const moveToken = (tokenId: number) => {
    dispatch({ type: 'MOVE_TOKEN', tokenId });
  };

  return {
    tokens: state.tokens,
    currentPlayer: state.currentPlayer,
    diceValue: state.diceValue,
    phase: state.phase,
    rollDice,
    moveToken,
  };
};
