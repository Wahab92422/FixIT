import {CommonActions, StackActions} from '@react-navigation/native';
import {isReadyRef, navigationRef} from './navigation-helper';

export function navigate(name: string, params?: object) {
  if (isReadyRef.current && navigationRef.current) {
    navigationRef.current.navigate(name as never, params as never);
  }
}

export function replace(name: string, params?: object) {
  if (isReadyRef.current && navigationRef.current) {
    navigationRef.current?.dispatch(StackActions.replace(name as never, params as never));
  }
}

export function reset(name: string, params?: object) {
  if (isReadyRef.current && navigationRef.current) {
    navigationRef.current.reset({
      index: 0,
      routes: [{name, params}],
    });
  }
}

export function goBack() {
  if (isReadyRef?.current && navigationRef?.current) {
    navigationRef?.current?.dispatch(CommonActions?.goBack());
  }
}

export function goBackward(
  list_multi: string[],
  list_single: string[],
  route?: string,
) {
  const currentRoute = navigationRef?.current?.getCurrentRoute();
  const isMulti = list_multi?.includes(currentRoute?.name ?? '');
  const isSingle = list_single?.includes(currentRoute?.name ?? '');
  if (isReadyRef?.current && navigationRef?.current) {
    if (isMulti) {
      goBack();
      goBack();
      route ? navigate(route) : null;
    }
    if (isSingle) {
      goBack();
      route ? navigate(route) : null;
    }
  }
}

export function canGoBack() {
  if (isReadyRef.current && navigationRef.current) {
    return navigationRef.current.canGoBack();
  }
  return false;
}

export function getCurrentRoute() {
  return navigationRef?.current?.getCurrentRoute();
}

export function getCurrentRouteParams() {
  const currentRoute = navigationRef?.current?.getCurrentRoute();
  return currentRoute?.params;
}

export function goToFirstRoute() {
  navigationRef.current?.dispatch(StackActions.popToTop());
}
