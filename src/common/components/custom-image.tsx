import {colors} from '../constants';
import {useTheme} from '../contexts/theme-context';
import {ImageOff, User} from 'lucide-react-native';
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import FastImage, {ImageStyle, ResizeMode} from 'react-native-fast-image';

//----------------------
interface IImageProps {
  url?: string;
  imageStyles?: StyleProp<ImageStyle>;
  imgPath?: boolean;
  resizeMode?: ResizeMode;
  localPath?: string;
  showNoImageFound?: boolean;
}

const PlaceholderIcon = ({
  showNoImageFound,
  style,
}: {
  showNoImageFound: boolean;
  style?: StyleProp<ViewStyle>;
}) => {
  const {theme} = useTheme();
  const Icon = showNoImageFound ? ImageOff : User;
  return (
    <View style={[styles.placeholder, style]}>
      <Icon size={32} color={theme.textTertiary} strokeWidth={1.5} />
    </View>
  );
};

const CustomImage = ({
  imageStyles,
  url,
  imgPath = false,
  resizeMode,
  localPath,
  showNoImageFound = false,
}: IImageProps) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(!!url && !imgPath);
    return () => {
      setLoading(false);
      setError(false);
    };
  }, [url, imgPath]);

  const showPlaceholder = imgPath || !url || error;
  if (showPlaceholder) {
    return (
      <PlaceholderIcon
        showNoImageFound={showNoImageFound}
        style={[imageStyles ?? styles.image, styles.placeholderWrap]}
      />
    );
  }

  return (
    <View style={imageStyles ?? styles.image}>
      <FastImage
        style={StyleSheet.absoluteFill}
        source={{
          uri: url,
          priority: FastImage.priority.normal,
          cache: FastImage.cacheControl.immutable,
        }}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
        resizeMode={resizeMode ?? FastImage.resizeMode.cover}
      />
      {loading && (
        <ActivityIndicator
          color={colors.primary}
          style={styles.loader}
          size="small"
        />
      )}
    </View>
  );
};

export default CustomImage;

//------------------------------------
const styles = StyleSheet.create({
  container: {
    height: 100,
    width: 100,
    borderRadius: 50,
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: 50,
    overflow: 'hidden',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.lightGrey,
  },
  placeholderWrap: {
    borderRadius: 50,
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
