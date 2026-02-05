import type { DropdownItem } from '@components/custom-dropdown/custom-dropdown';
import { CustomMultiSelectDropDown } from '@components/custom-multiselect-dropdown';
import { useField, useFormikContext } from 'formik';
import React, { useMemo } from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';

type PickerItem = {
  label: string;
  value: string | number;
};

type FormikMultiSelectDropDownProps = {
  label?: string;
  name: string;
  isRequired?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  items: Array<PickerItem>;
  placeholder: string;
  onValueChange?: (values: any[]) => void;
  selectedValue?: any;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  searchable?: boolean;
  showClear?: boolean;
  maxVisibleItems?: number;
  showSelectAll?: boolean;
  selectAllLabel?: string;
  mode?: 'BADGE' | 'DEFAULT' | 'SIMPLE';
  onOpen?: () => void;
  onClose?: () => void;
};

const FormikMultiSelectDropDown: React.FC<FormikMultiSelectDropDownProps> = ({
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
  showSelectAll = true,
  selectAllLabel = 'Select All',
  mode = 'BADGE',
  onOpen,
  onClose,
}) => {
  const [field, meta, helpers] = useField(name);
  const { validateField } = useFormikContext();

  const value = selectedValue !== undefined ? selectedValue : field.value;

  const transformedData = useMemo<DropdownItem[]>(() => {
    return (items || []).map(item => ({
      label: item?.label || '',
      value: String(item?.value || ''), // Convert to string as CustomMultiSelectDropdown expects string values
    }));
  }, [items]);

  const dropdownId = useMemo(() => `formik-multiselect-dropdown-${name}`, [name]);

  const handleChange = async (newValues: string[]) => {
    const convertedValues = (newValues || [])?.map(stringValue => {
      const originalItem = (items || []).find(item => String(item?.value) === stringValue);
      return originalItem && typeof originalItem?.value === 'number'
        ? originalItem.value
        : stringValue;
    });

    helpers.setValue(convertedValues, true);

    if (onValueChange) {
      onValueChange(convertedValues);
    }

    await validateField(name);
  };

  const handleOpen = () => {
    onOpen?.();
  };

  const handleClose = async () => {
    helpers.setTouched(true, true);
    await validateField(name);
    onClose?.();
  };

  const stringValues = useMemo(() => {
    if (!value || !Array.isArray(value)) {
      return [];
    }
    return value.map(v => String(v));
  }, [value]);

  return (
    <CustomMultiSelectDropDown
      id={dropdownId}
      label={isRequired ? `${label} *` : label}
      placeholder={placeholder}
      data={transformedData}
      value={stringValues}
      onChange={handleChange}
      searchable={searchable}
      showClear={showClear}
      maxVisibleItems={maxVisibleItems}
      showSelectAll={showSelectAll}
      selectAllLabel={selectAllLabel}
      mode={mode}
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

export default FormikMultiSelectDropDown;
