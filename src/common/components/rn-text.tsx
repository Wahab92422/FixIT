import {colors, fonts} from '../constants';
import React, {memo, ReactNode, useMemo} from 'react';
import {StyleProp, Text, TextProps, TextStyle} from 'react-native';

//-------------------------------------------------
interface IProps extends TextProps {
  text?: string | number;
  children?: ReactNode;
  color?: string;
  fontSize?: number;
  type?:
    | 'heading'
    | 'heading1'
    | 'heading2'
    | 'heading3'
    | 'heading4'
    | 'heading5'
    | 'subheading'
    | 'description'
    | 'regular'
    | 'disabled'
    | 'underlined';
  fontFamily?: string;
  lineHeight?: number;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  textDecorationLine?: 'none' | 'underline' | 'line-through';
  letterSpacing?: number;
  textTransform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
  style?: StyleProp<TextStyle>;
  textShadowColor?: string;
  textShadowOffset?: {width: number; height: number};
  textShadowRadius?: number;
  numberOfLines?: number;
  ellipsizeMode?: 'head' | 'middle' | 'tail';
  adjustsFontSizeToFit?: boolean;
}
//-------------------------------------------------

const RNText = memo(
  ({
    style,
    text,
    children,
    color,
    fontSize = 14,
    type = 'regular',
    fontFamily = fonts.MONASANS_REGULAR,
    lineHeight,
    textAlign = 'left',
    textDecorationLine = 'none',
    letterSpacing,
    textTransform = 'none',
    textShadowColor,
    textShadowOffset,
    textShadowRadius,
    numberOfLines,
    ellipsizeMode = 'tail',
    adjustsFontSizeToFit = false,
    ...props
  }: IProps) => {
    const getTextStyle = useMemo(() => {
      let textStyle: TextStyle = {
        fontSize,
        fontFamily,
        color: color || colors.black,
        lineHeight,
        textAlign,
        textDecorationLine,
        letterSpacing,
        textTransform,
        textShadowColor,
        textShadowOffset,
        textShadowRadius,
      };

      switch (type) {
        case 'heading':
          textStyle = {
            ...textStyle,
            fontSize: 16,
            lineHeight: 20,
            fontFamily: fonts.MONASANS_SEMIBOLD,
          };
          break;
        case 'subheading':
          textStyle = {
            ...textStyle,
            fontSize: 14,
            lineHeight: 18,
            fontFamily: fonts.MONASANS_SEMIBOLD,
          };
          break;
        case 'heading1':
          textStyle = {
            ...textStyle,
            fontSize: 18,
            lineHeight: 22,
            fontFamily: fonts.MONASANS_SEMIBOLD,
          };
          break;
        case 'heading2':
          textStyle = {
            ...textStyle,
            fontSize: 20,
            lineHeight: 24,
            fontFamily: fonts.MONASANS_BOLD,
          };
          break;
        case 'heading3':
          textStyle = {
            ...textStyle,
            fontSize: 22,
            lineHeight: 26,
            fontFamily: fonts.MONASANS_SEMIBOLD,
          };
          break;
        case 'heading4':
          textStyle = {
            ...textStyle,
            fontSize: 36,
            lineHeight: 40,
            fontFamily: fonts.MONASANS_SEMIBOLD,
          };
          break;
        case 'heading5':
          textStyle = {
            ...textStyle,
            fontSize: 42,
            lineHeight: 46,
            fontFamily: fonts.MONASANS_SEMIBOLD,
          };
          break;
        case 'description':
          textStyle = {
            ...textStyle,
            fontSize: 11,
            fontFamily: fonts.MONASANS_REGULAR,
          };
          break;
        case 'disabled':
          textStyle = {...textStyle, color: colors.gray};
          break;
        case 'underlined':
          textStyle = {...textStyle, textDecorationLine: 'underline'};
          break;
        case 'regular':
        default:
          textStyle = {lineHeight: 14, ...textStyle};
          break;
      }

      return textStyle;
    }, [
      color,
      fontSize,
      type,
      fontFamily,
      lineHeight,
      textAlign,
      textDecorationLine,
      letterSpacing,
      textTransform,
      textShadowColor,
      textShadowOffset,
      textShadowRadius,
    ]);

    return (
      <Text
        style={[getTextStyle, style]}
        numberOfLines={numberOfLines}
        ellipsizeMode={ellipsizeMode}
        adjustsFontSizeToFit={adjustsFontSizeToFit}
        allowFontScaling={false}
        {...props}>
        {text ?? children}
      </Text>
    );
  },
);

export default RNText;
