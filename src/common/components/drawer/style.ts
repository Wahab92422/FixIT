import {fonts} from '../../constants';
import {Dimensions, StyleSheet} from 'react-native';

const {height} = Dimensions.get('window');
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: height * 0.02,
  },
  userInfoSection: {
    paddingStart: 20,
    paddingEnd: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    height: StyleSheet.hairlineWidth,
    width: '88%',
    marginTop: 8,
    marginBottom: 8,
    alignSelf: 'center',
  },
  userName: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.MONASANS_BOLD,
    paddingTop: 2,
    paddingLeft: 12,
    paddingRight: 8,
    textTransform: 'capitalize',
  },
  profile: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: fonts.MONASANS_MEDIUM,
    paddingLeft: 12,
  },
  avatarWrapper: {
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    width: 56,
    height: 56,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  drawerItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    minHeight: 48,
  },
  itemText: {
    fontSize: 15,
    lineHeight: 20,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    width: '100%',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  caption: {
    fontSize: 12,
    fontFamily: fonts.MONASANS_MEDIUM,
    textAlign: 'center',
  },
  midContainer: {paddingStart: 10},
  bottomContainer: {paddingStart: 20, paddingBottom: 10},
  drawerItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
    paddingRight: 20,
  },
});

export default styles;
