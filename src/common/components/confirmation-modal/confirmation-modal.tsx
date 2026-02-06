import React from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import BackgroundBlurView from '../blur-view';
import PrimaryButton from '../primary-button/primary-button';
import RNText from '../rn-text';
import { fonts } from '../../constants';
import { useTheme } from '../../contexts/theme-context';

interface ConfirmationModalProps {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

/**
 * Reusable confirmation modal component
 */
const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  visible,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Close',
  onConfirm,
  onCancel,
  loading = false,
}) => {
  const { theme } = useTheme();

  return (
    <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={onCancel}>
      <BackgroundBlurView>
        <View style={styles.overlay}>
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <RNText style={[styles.title, { color: theme.text }]}>{title}</RNText>
            <RNText style={[styles.message, { color: theme.textSecondary }]}>{message}</RNText>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={onCancel}
                style={[styles.cancelButton, { borderColor: theme.border }]}
                disabled={loading}>
                <RNText style={[styles.cancelText, { color: theme.text }]}>{cancelText}</RNText>
              </TouchableOpacity>
              <PrimaryButton
                title={confirmText}
                onPress={onConfirm}
                disabled={loading}
                loading={loading}
                style={styles.confirmButton}
              />
            </View>
          </View>
        </View>
      </BackgroundBlurView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_REGULAR,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
  confirmButton: {
    flex: 1,
    marginTop: 0,
  },
});

export default ConfirmationModal;
