import {fonts} from '../../constants';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    minHeight: 48,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    textAlign: 'center',
  },
  icon: {
    paddingRight: 8,
  },
});

export default styles;
