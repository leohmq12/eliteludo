/**
 * Learn more about Light and Dark modes:
 * https://docs.expo.io/guides/color-schemes/
 */

import { StyleSheet, Text as DefaultText, View as DefaultView } from 'react-native';
import { cssInterop } from 'react-native-css-interop';

import Colors from '@/constants/Colors';
import { useColorScheme } from './useColorScheme';

cssInterop(DefaultText, { className: 'style' });
cssInterop(DefaultView, { className: 'style' });

type ThemeProps = {
  lightColor?: string;
  darkColor?: string;
};

export type TextProps = ThemeProps & DefaultText['props'];
export type ViewProps = ThemeProps & DefaultView['props'];

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const theme = useColorScheme() ?? 'light';
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors[theme][colorName];
  }
}

export function Text(props: TextProps) {
  const { style, lightColor, darkColor, ...otherProps } = props;
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const flattenedStyle = StyleSheet.flatten(style);
  const styleFontFamily = typeof flattenedStyle?.fontFamily === 'string' ? flattenedStyle.fontFamily : undefined;
  const rawWeight = flattenedStyle?.fontWeight;
  const weightNumber = typeof rawWeight === 'string' ? Number.parseInt(rawWeight, 10) : undefined;
  const fontFamily =
    styleFontFamily ??
    (rawWeight === 'bold' || (Number.isFinite(weightNumber) && (weightNumber as number) >= 700)
      ? 'Cinzel_700Bold'
      : 'Cinzel_400Regular');

  return <DefaultText style={[{ color, fontFamily }, style]} {...otherProps} />;
}

export function View(props: ViewProps) {
  const { style, lightColor, darkColor, ...otherProps } = props;
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  return <DefaultView style={[{ backgroundColor }, style]} {...otherProps} />;
}
