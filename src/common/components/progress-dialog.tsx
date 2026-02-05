import {colors} from '../constants';
import React from 'react';
import {Modal, ModalProps, StyleSheet, View} from 'react-native';
import BackgroundBlurView from './blur-view';
import Progress from './progress';
import RNText from './rn-text';

//------------------------------
interface IProgressDialogProps {
  visible: boolean;
  props?: ModalProps;
  text?: string;
  color?: string;
}

//------------------------------------------------------------------------------
const ProgressDialog: React.FC<IProgressDialogProps> = ({
  visible,
  props,
  text,
  color,
}) => (
  <Modal visible={visible} transparent={true} animationType={'fade'} {...props}>
    <BackgroundBlurView />
    <View style={styles.container}>
      <View style={styles.loadingWrapper}>
        <RNText style={{fontSize: 16, color: color ?? colors.primary}}>
          {text ? text : 'Loading'}
        </RNText>
        <Progress style={{marginTop: 24}} color={color ?? colors.primary} />
      </View>
    </View>
  </Modal>
);

export default ProgressDialog;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00000077',
  },
  loadingWrapper: {
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 48,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
});
