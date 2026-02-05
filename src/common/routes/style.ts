import type {Theme} from '../themes';

export const getRoutesStyles = (theme: Theme) => ({
  safeAreaTop: {
    backgroundColor: theme.primaryDark,
  },
  safeAreaBottom: (isLoggedIn: boolean) => ({
    backgroundColor: isLoggedIn ? theme.surface : theme.primary,
  }),
});
