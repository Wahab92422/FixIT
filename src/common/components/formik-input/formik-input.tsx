import RNText from '../rn-text';
import {fonts} from '../../constants';
import {useTheme} from '../../contexts/theme-context';
import {useField} from 'formik';
import {Eye, EyeOff} from 'lucide-react-native';
import React, {useState} from 'react';
import {
  KeyboardTypeOptions,
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

interface IFormikInputProps extends TextInputProps {
  label?: string;
  name: string;
  isRequired?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorTextStyle?: StyleProp<TextStyle>;
  keyboardType?: KeyboardTypeOptions;
  editable?: boolean;
  placeholder?: string;
  formatter?: (text: string) => string;
  unformatter?: (text: string) => string;
  isAuth?: boolean;
}

const FormikInput: React.FC<IFormikInputProps> = ({
  label,
  isRequired = false,
  name,
  containerStyle,
  labelStyle,
  errorTextStyle,
  keyboardType = 'default',
  editable = true,
  secureTextEntry,
  placeholder,
  inputContainerStyle,
  isAuth = false,
  ...props
}) => {
  const {theme} = useTheme();
  const [field, meta, helpers] = useField(name);
  const [visible, setVisible] = useState<boolean>(!secureTextEntry);

  const dynamicStyles = {
    label: {color: theme.text},
    requiredAsterisk: {color: theme.text},
    inputContainer: {
      backgroundColor: theme.background,
      borderColor: theme.border,
    },
    inputErrorContainer: {
      backgroundColor: theme.transparentRed,
      borderColor: theme.red,
    },
    disabledContainer: {
      backgroundColor: theme.disabled,
      borderColor: theme.border,
      opacity: 0.6,
    },
    input: {color: theme.text},
    errorText: {color: theme.red},
    disableText: {color: theme.textTertiary},
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <View style={styles.row}>
          <RNText
            style={[styles.label, dynamicStyles.label, labelStyle]}
            text={label}
          />
          {isRequired && (
            <RNText
              style={[styles.requiredAsterisk, dynamicStyles.requiredAsterisk]}>
              *
            </RNText>
          )}
        </View>
      )}

      <View
        style={[
          meta.touched && meta.error
            ? [styles.inputErrorContainer, dynamicStyles.inputErrorContainer]
            : [styles.inputContainer, dynamicStyles.inputContainer],
          inputContainerStyle,
          !editable && [
            styles.disabledContainer,
            dynamicStyles.disabledContainer,
          ],
        ]}>
        <TextInput
          {...props}
          value={props.formatter ? props.formatter(field.value) : field.value}
          onChangeText={val => {
            const raw = props.unformatter ? props.unformatter(val) : val;
            helpers.setValue(raw);
          }}
          onBlur={() => helpers.setTouched(true)}
          allowFontScaling={false}
          style={[
            styles.input,
            !editable
              ? [styles.disableText, dynamicStyles.disableText]
              : dynamicStyles.input,
            props.style,
          ]}
          secureTextEntry={secureTextEntry && !visible}
          keyboardType={keyboardType}
          editable={editable}
          placeholder={placeholder}
          placeholderTextColor={theme.textTertiary}
          accessibilityLabel={label}
        />
        {secureTextEntry && (
          <Pressable
            onPress={() => setVisible(!visible)}
            style={styles.iconContainer}>
            {visible ? (
              <Eye size={25} color={theme.primary} style={styles.icon} />
            ) : (
              <EyeOff size={25} color={theme.primary} style={styles.icon} />
            )}
          </Pressable>
        )}
      </View>

      {/* Error Section */}

      {meta.touched && meta.error && (
        <RNText
          style={[styles.errorText, dynamicStyles.errorText, errorTextStyle]}>
          {meta.error}
        </RNText>
      )}
    </View>
  );
};

export default FormikInput;

const styles = StyleSheet.create({
  container: {
    paddingBottom: 10,
  },
  row: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 14,
    fontFamily: fonts.MONASANS_MEDIUM,
    marginBottom: 5,
  },
  requiredAsterisk: {},
  inputContainer: {
    height: 50,
    borderRadius: 10,
    paddingLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  inputErrorContainer: {
    height: 50,
    borderRadius: 10,
    paddingLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  disabledContainer: {
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontFamily: fonts.MONASANS_MEDIUM,
    fontSize: 14,
    height: 40,
    borderRadius: 10,
  },
  iconContainer: {
    height: 40,
    padding: 10,
    paddingRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
  },
  disableText: {},
  icon: {marginLeft: 5},
});
