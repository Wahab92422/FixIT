import { NavigationHelpers, ParamListBase, TabNavigationState } from '@react-navigation/native';
import { Calendar, ClipboardList, User, Wrench } from 'lucide-react-native';
import React, { Fragment } from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { fonts, ScreenEnum } from '../../constants';
import { useTheme } from '../../contexts/theme-context';
import { RootState } from '../../redux/store';
import RNText from '../rn-text';

interface BottomTabBarProps {
  state: TabNavigationState<ParamListBase>;
  descriptors: Record<string, any>;
  navigation: NavigationHelpers<ParamListBase>;
}

const mapStateToProps = (state: RootState) => {
  return {};
};

const BottomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const { theme } = useTheme();
  const dynamicStyles = {
    innerView: {
      backgroundColor: theme.surface,
      borderTopColor: theme.border,
      shadowColor: theme.black,
    },
    labelStyle: { color: theme.textSecondary },
  };

  return (
    <>
      <View style={[styles.bar, { backgroundColor: theme.background }]}>
        <View style={[styles.innerView, dynamicStyles.innerView]}>
          {state.routes.map((route, index) => {
            const descriptor = descriptors[route.key] || {};
            const { options } = descriptor;

            const label =
              options?.tabBarLabel !== undefined
                ? options?.tabBarLabel
                : options?.title !== undefined
                ? options?.title
                : route?.name;

            const isFocused = state.index === index;

            const onPress = () => {
              if (!isFocused) {
                navigation.navigate(route?.name as any);
              }
            };

            return (
              <Fragment key={route?.key || route?.name}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  disabled={isFocused}
                  accessibilityRole="button"
                  accessibilityLabel={options?.tabBarAccessibilityLabel}
                  testID={options?.tabBarTestID}
                  onPress={onPress}
                  style={styles.tabView}>
                  {isFocused ? (
                    <View>
                      {label === ScreenEnum.Dashoard ? (
                        <Calendar size={25} color={theme.primaryDark} strokeWidth={2.5} />
                      ) : label === ScreenEnum.Services ? (
                        <Wrench size={25} color={theme.primaryDark} strokeWidth={2.5} />
                      ) : label === ScreenEnum.Bookings ? (
                        <ClipboardList size={25} color={theme.primaryDark} strokeWidth={2.5} />
                      ) : (
                        <User size={25} color={theme.primaryDark} strokeWidth={2.5} />
                      )}
                    </View>
                  ) : (
                    <View>
                      {label === ScreenEnum.Dashoard ? (
                        <Calendar size={25} color={theme.primary} strokeWidth={2} />
                      ) : label === ScreenEnum.Services ? (
                        <Wrench size={25} color={theme.primary} strokeWidth={2} />
                      ) : label === ScreenEnum.Bookings ? (
                        <ClipboardList size={25} color={theme.primary} strokeWidth={2} />
                      ) : (
                        <User size={25} color={theme.primary} strokeWidth={2} />
                      )}
                    </View>
                  )}

                  <RNText
                    style={[
                      styles.labelStyle,
                      dynamicStyles.labelStyle,
                      {
                        color: isFocused ? theme.primaryDark : theme.primary,
                      },
                    ]}>
                    {label?.toString()}
                  </RNText>
                </TouchableOpacity>
              </Fragment>
            );
          })}
        </View>
      </View>
    </>
  );
};

export default connect(mapStateToProps)(BottomTabBar);

//--------------------------------
const styles = StyleSheet.create({
  bar: {
    paddingTop: 8,
  },
  innerView: {
    height: 64,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
    marginBottom: Platform.OS === 'ios' ? 0 : 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 6,
  },
  labelStyle: {
    fontSize: 12,
    paddingTop: 4,
    fontFamily: fonts.MONASANS_MEDIUM,
  },
  tabView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
});
