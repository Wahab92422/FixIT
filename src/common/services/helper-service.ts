import {clearAllAuthStates} from '../redux/slice/auth/auth-slice';
import {setIsConnected} from '../redux/slice/common/net-info-slice';
import {setToastMessage} from '../redux/slice/common/toast-message-slice';
import store from '../redux/store';
import PrefManager from './session-service';
import {uniqBy} from 'lodash';
import moment from 'moment';
import {showMessage} from 'react-native-flash-message';
import * as Yup from 'yup';

export class HelperService {
  private static _instance: HelperService;
  private constructor() {}

  public static getInstance = () => {
    if (!HelperService._instance) {
      HelperService._instance = new HelperService();
    }
    return HelperService._instance;
  };

  //------------------------------------------------------------------------
  getParsedData = (data: string) => {
    try {
      return JSON.parse(data);
    } catch (error) {
      return data;
    }
  };

  //------------------------------------------------------------------------
  clearAllStates = async () => {
    const dispatch = store.store.dispatch;

    PrefManager.clearKey('accessToken');
    PrefManager.clearKey('refreshToken');
    dispatch(clearAllAuthStates());
  };

  getDateTimeStartOfDay = (date: Date, momentFormat?: boolean) => {
    let dt = moment(date).format('YYYY-MM-DD');
    const _date = moment(`${dt}T00:00:00.000Z`).toDate();
    const _momentDate = moment(`${dt}T00:00:00.000Z`);
    return momentFormat ? _momentDate : _date;
  };

  showNetworkStatus = (isConnected: boolean) => {
    const prevStatus = store.store.getState()?.netInfo.isConnected;
    const dispatch = store.store.dispatch;

    if (prevStatus != isConnected) {
      dispatch(setIsConnected(isConnected));
      if (!isConnected) {
        showMessage({
          type: 'danger',
          icon: 'warning',
          message: 'Internet unavailable!',
          autoHide: false,
          hideOnPress: true,
        });
      } else {
        showMessage({
          type: 'success',
          icon: 'success',
          message: 'Back Online!',
          duration: 2000,
          hideOnPress: true,
        });
      }
    }
  };

  isNetAvailable = () => {
    const netInfo = store?.store?.getState()?.netInfo?.isConnected;
    const dispatch = store.store.dispatch;
    if (!netInfo) {
      dispatch(setToastMessage('Internet unavailable!'));
      return false;
    } else {
      return true;
    }
  };

  isSchemaValid = async (
    schema: Yup.ObjectSchema<{}, Yup.AnyObject, {}, ''>,
    formData: Object,
  ): Promise<{
    error: boolean;
    data: any;
    msg: string | null;
  }> => {
    return schema
      .validate(formData, {abortEarly: false})
      .then(data => {
        return {error: false, data: data, msg: null};
      })
      .catch(err => {
        return {error: true, data: null, msg: err?.errors[0]};
      });
  };

  getMergedData = (existingRecords: any[], newRecords: any[]) => {
    const combinedRecords = [...existingRecords, ...newRecords];
    return uniqBy(combinedRecords, 'id');
  };
}
