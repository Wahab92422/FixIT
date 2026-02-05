import { CustomDropDown } from '@components/custom-dropdown';
import type { DropdownItem } from '@components/custom-dropdown/custom-dropdown';
import { useField, useFormikContext } from 'formik';
import React, { useMemo } from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';

type PickerItem = {
  label: string;
  value: string | number;
};

type FormikDropDownProps = {
  label?: string;
  name: string;
  isRequired?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  items: Array<PickerItem>;
  placeholder: string;
  onValueChange?: (item: { label: string; value: any }) => void;
  selectedValue?: any;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  searchable?: boolean;
  showClear?: boolean;
  maxVisibleItems?: number;
  onOpen?: () => void;
  onClose?: () => void;
};

const FormikDropDown: React.FC<FormikDropDownProps> = ({
  label,
  isRequired,
  name,
  selectedValue,
  containerStyle,
  items,
  placeholder,
  onValueChange,
  labelStyle,
  errorStyle,
  searchable = true,
  showClear = true,
  maxVisibleItems = 6,
  onOpen,
  onClose,
}) => {
  const [field, meta, helpers] = useField(name);
  const { validateField } = useFormikContext();

  const value = selectedValue !== undefined ? selectedValue : field.value;

  const transformedData = useMemo<DropdownItem[]>(() => {
    return (items || []).map(item => ({
      label: item?.label || '',
      value: String(item?.value || ''),
    }));
  }, [items]);

  const dropdownId = useMemo(() => `formik-dropdown-${name}`, [name]);
  const valueChangedRef = React.useRef(false);

  const handleChange = async (newValue: string | null) => {
    const originalItem = (items || []).find(item => String(item?.value) === newValue);
    const convertedValue =
      originalItem && typeof originalItem?.value === 'number' ? originalItem.value : newValue;

    valueChangedRef.current = true;
    helpers.setValue(convertedValue, true);
    helpers.setTouched(true, false);
    if (originalItem && onValueChange) {
      onValueChange({
        label: originalItem?.label || '',
        value: convertedValue,
      });
    }
    Promise.resolve().then(async () => {
      await validateField(name);
      setTimeout(() => {
        valueChangedRef.current = false;
      }, 50);
    });
  };

  const handleOpen = () => {
    onOpen?.();
  };

  const handleClose = async () => {
    if (!valueChangedRef.current) {
      helpers.setTouched(true, false);
      Promise.resolve().then(async () => {
        await validateField(name);
      });
    }
    onClose?.();
  };

  const stringValue = value !== null && value !== undefined ? String(value) : null;

  return (
    <CustomDropDown
      id={dropdownId}
      label={isRequired ? `${label} *` : label}
      placeholder={placeholder}
      data={transformedData}
      value={stringValue}
      onChange={handleChange}
      searchable={searchable}
      showClear={showClear}
      maxVisibleItems={maxVisibleItems}
      error={meta.error}
      touched={meta.touched}
      containerStyle={containerStyle}
      labelStyle={labelStyle}
      errorStyle={errorStyle}
      onOpen={handleOpen}
      onClose={handleClose}
    />
  );
};

export default FormikDropDown;
