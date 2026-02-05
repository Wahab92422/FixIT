import {fonts} from '@constants';
import {useTheme} from '@contexts/theme-context';
import React, {FC, ReactNode} from 'react';
import {
  Platform,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

import RNText from '@components/rn-text';
import {DrawerActions} from '@react-navigation/native';
import {ArrowLeft, Menu, User} from 'lucide-react-native';
import {navigationRef} from '../../../navigation-helper';
import {goBack} from '../../../root-navigation';

interface CustomHeaderProps {
  title: string;
  style?: StyleProp<ViewStyle>;
  drawer?: boolean;
  rightIcon?: boolean;
  isGoBack?: boolean;
  rightChildren?: ReactNode;
  onBackPress?: () => void;
  isCapitalized?: boolean;
}

const CustomHeader: FC<CustomHeaderProps> = ({
  isGoBack,
  title,
  style,
  drawer,
  rightIcon,
  rightChildren,
  onBackPress,
  isCapitalized = true,
}) => {
  const {theme} = useTheme();
  const openDrawer = () => {
    navigationRef.current.dispatch(DrawerActions.openDrawer());
  };

  const onGoBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      goBack();
    }
  };

  const headerBg = {backgroundColor: theme.primary};
  const iconColor = theme.textInverse;
  const titleColor = theme.textInverse;

  return (
    <View style={[styles.container, headerBg, style]}>
      <View style={styles.mainWrapper}>
        <View style={styles.sideArea}>
          {isGoBack ? (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.iconTouch}
              onPress={onGoBackPress}
              hitSlop={{top: 12, bottom: 12, left: 12, right: 12}}>
              <ArrowLeft size={24} color={iconColor} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              activeOpacity={0.8}
              disabled={!drawer}
              onPress={openDrawer}
              style={styles.iconTouch}
              hitSlop={{top: 12, bottom: 12, left: 12, right: 12}}>
              {drawer ? <Menu size={26} color={iconColor} /> : <View style={styles.empty} />}
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.titleArea}>
          <RNText
            style={[styles.title, {color: titleColor, textTransform: isCapitalized ? 'capitalize' : 'none'}]}
            numberOfLines={1}
            ellipsizeMode="tail">
            {title}
          </RNText>
        </View>
        <View style={styles.sideArea}>
          {rightIcon ? (
            <View style={styles.iconWrap}>
              <User size={22} color={iconColor} strokeWidth={2} />
            </View>
          ) : (
            rightChildren ?? <View style={styles.empty} />
          )}
        </View>
      </View>
    </View>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  container: {
    minHeight: 56,
    paddingTop: Platform.OS === 'ios' ? 12 : 8,
    width: '100%',
    borderBottomWidth: 0,
    ...Platform.select({
      android: {elevation: 2},
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
    }),
  },
  mainWrapper: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    minHeight: 44,
  },
  sideArea: {
    flex: 0.2,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
  },
  iconTouch: {
    padding: 10,
    borderRadius: 22,
  },
  titleArea: {
    flex: 0.6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  iconWrap: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 17,
    fontFamily: fonts.MONASANS_BOLD,
  },
  empty: {
    width: 36,
    height: 36,
  },
});
