import { dropdownManager } from '@components/drop-down-manager';
import { colors, fonts } from '@constants';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Keyboard,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

export type DropdownItem = {
  label: string;
  value: string;
};

export type CustomDropdownProps = {
  id: string;
  data: DropdownItem[];
  label?: string;
  placeholder?: string;
  containerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  value: string | null;
  onChange: (value: string | null) => void;
  error?: string | null;
  touched?: boolean;

  searchable?: boolean;
  showClear?: boolean;
  maxVisibleItems?: number;
  onOpen?: () => void;
  onClose?: () => void;
};

const ITEM_HEIGHT = 40;

function CustomDropdown(props: CustomDropdownProps) {
  const {
    id,
    data,
    label,
    placeholder = 'Select...',
    containerStyle,
    labelStyle,
    errorStyle,
    value,
    onChange,
    error,
    touched,
    searchable = true,
    showClear = true,
    maxVisibleItems = 6,
    onOpen,
    onClose,
  } = props;

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const animatedHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const unsub = dropdownManager.subscribe(openedId => {
      if (openedId !== id) {
        setOpen(false);
        animate(0);
        onClose?.();
      }
    });

    return unsub;
  }, []);

  const toggle = () => {
    Keyboard.dismiss();
    const newState = !open;
    setOpen(newState);

    const height = newState
      ? Math.min(data?.length || 0, maxVisibleItems || 6) * ITEM_HEIGHT + (searchable ? 45 : 0)
      : 0;

    animate(height);

    if (newState) {
      dropdownManager.open(id);
      onOpen?.();
    } else {
      onClose?.();
    }
  };

  const animate = (toValue: number) => {
    Animated.timing(animatedHeight, {
      toValue,
      duration: 220,
      useNativeDriver: false,
    }).start();
  };

  const filteredData = (data || []).filter(d =>
    d?.label?.toLowerCase()?.includes(search?.toLowerCase() || ''),
  );

  const isSelected = (itemValue: string) => {
    return value === itemValue;
  };

  const handleSelect = (itemValue: string) => {
    onChange(itemValue);
    setOpen(false);
    animate(0);
    onClose?.();
  };

  const clearSelection = () => {
    onChange(null);
    setSearch('');
  };

  const selectedLabel = () => {
    if (!value) {
      return placeholder;
    }

    return data?.find(i => i?.value === value)?.label || placeholder;
  };

  const showError = touched && error;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}

      <TouchableOpacity
        activeOpacity={0.9}
        onPress={toggle}
        style={[styles.dropdownTrigger, showError && styles.errorContainer]}>
        <Text style={[styles.triggerText, !value && styles.placeholderText]}>
          {selectedLabel()}
        </Text>

        {showClear && value && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={clearSelection}
            style={styles.clearButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}

        <View style={[styles.chevronIcon, open && styles.chevronIconOpen]} />
      </TouchableOpacity>

      <Animated.View
        style={[
          styles.dropdownList,
          {
            height: animatedHeight,
            borderWidth: open ? 1 : 0,
          },
        ]}>
        {data?.length > 0 && searchable && (
          <TextInput
            placeholder="Search..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            placeholderTextColor={colors.gray}
          />
        )}

        <FlatList
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
          data={filteredData || []}
          keyExtractor={item => item?.value || ''}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => handleSelect(item?.value)}
              style={[styles.listItem, isSelected(item?.value) && styles.listItemSelected]}>
              <Text
                style={[
                  styles.listItemText,
                  isSelected(item?.value) && styles.listItemTextSelected,
                ]}>
                {item?.label}
              </Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No items found</Text>
            </View>
          }
        />
      </Animated.View>

      {showError && <Text style={[styles.errorText, errorStyle]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    fontFamily: fonts.MONASANS_MEDIUM,
    color: colors.text,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
    minHeight: 44,
  },
  triggerText: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.MONASANS_MEDIUM,
    color: colors.text,
  },
  placeholderText: {
    fontFamily: fonts.MONASANS_REGULAR,
    color: colors.gray,
  },
  clearButton: {
    marginRight: 8,
    padding: 4,
  },
  clearIcon: {
    color: colors.gray,
    fontSize: 16,
  },
  chevronIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.primaryDark,
    marginLeft: 8,
  },
  chevronIconOpen: {
    transform: [{ rotate: '180deg' }],
  },
  dropdownList: {
    overflow: 'hidden',
    borderColor: colors.border,
    borderRadius: 8,
    marginTop: 5,
    backgroundColor: colors.white,
    maxHeight: 300,
  },
  searchInput: {
    padding: 8,
    borderBottomWidth: 1,
    borderColor: colors.lightestGray,
    fontSize: 14,
    fontFamily: fonts.MONASANS_REGULAR,
    color: colors.text,
  },
  listItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightestGray,
  },
  listItemSelected: {
    backgroundColor: colors.primaryLighter,
  },
  listItemText: {
    fontSize: 14,
    fontFamily: fonts.MONASANS_REGULAR,
    color: colors.text,
  },
  listItemTextSelected: {
    fontFamily: fonts.MONASANS_MEDIUM,
    color: colors.primaryDark,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontFamily: fonts.MONASANS_REGULAR,
    color: colors.gray,
  },
  errorContainer: {
    borderColor: colors.red,
    backgroundColor: colors.transparentRed,
  },
  errorText: {
    color: colors.red,
    marginTop: 4,
    fontSize: 12,
    fontFamily: fonts.MONASANS_REGULAR,
  },
});

export default CustomDropdown;
