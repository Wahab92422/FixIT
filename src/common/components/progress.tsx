import {useTheme} from '../contexts/theme-context';
import React from 'react';
import {ActivityIndicator, ActivityIndicatorProps} from 'react-native';

//---------------------------------------------------
const Progress = (props: ActivityIndicatorProps) => {
  const {theme} = useTheme();
  const {animating, size = 'large', color = theme.primary} = props;
  return (
    <ActivityIndicator
      animating={animating}
      size={size}
      color={color}
      {...props}
    />
  );
};

export default Progress;
