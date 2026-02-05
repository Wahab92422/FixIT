import RNText from '../rn-text';
import {useTheme} from '../../contexts/theme-context';
import {HelperService} from '../../services';
import React, {memo} from 'react';
import {
  StyleProp,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {DotIndicator} from 'react-native-indicators';
import styles from './styles';

//-------------------------------------------------
interface IButtonProps {
  onPress?: () => void;
  title: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  textStyle?: StyleProp<TextStyle>;
  childrenLeft?: React.ReactNode;
  loading?: boolean;
  checkNetwork?: boolean;
}
//-------------------------------------------------

const PrimaryButton = memo(
  ({
    onPress,
    title,
    style,
    textStyle,
    loading,
    disabled,
    childrenLeft,
    checkNetwork,
  }: IButtonProps) => {
    const {theme} = useTheme();
    return (
      <TouchableOpacity
        disabled={disabled}
        activeOpacity={0.85}
        style={[
          styles.container,
          {backgroundColor: theme.primary},
          disabled && {backgroundColor: theme.disabled},
          style,
        ]}
        onPress={() => {
          if (checkNetwork) {
            const isNetwork = HelperService?.getInstance()?.isNetAvailable();
            if (isNetwork) {
              onPress && onPress();
            }
          } else {
            onPress && onPress();
          }
        }}>
        {loading ? (
          <DotIndicator color={theme.textInverse} count={3} size={8} />
        ) : (
          <View style={styles.titleWrapper}>
            {childrenLeft && <View style={styles.icon}>{childrenLeft}</View>}
            <RNText
              style={[
                styles.title,
                {color: theme.textInverse},
                disabled && {color: theme.textDisabled},
                textStyle,
              ]}
              text={title}
            />
          </View>
        )}
      </TouchableOpacity>
    );
  },
);

export default PrimaryButton;
