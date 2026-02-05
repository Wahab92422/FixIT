import type { DropdownItem } from '../custom-dropdown/custom-dropdown';
import { dropdownManager } from '../drop-down-manager';
import { colors, fonts } from '@constants';
import React, { useEffect, useMemo, useRef, useState } from 'react';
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

export type CustomMultiSelectDropdownProps = {
  id: string;
  data: DropdownItem[];
  label?: string;
  placeholder?: string;
  containerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  value?: string[];
  onChange: (value: string[]) => void;
  error?: string | null;
  touched?: boolean;
  searchable?: boolean;
  showClear?: boolean;
  maxVisibleItems?: number;
  showSelectAll?: boolean;
  selectAllLabel?: string;
  mode?: 'BADGE' | 'DEFAULT' | 'SIMPLE';
  onOpen?: () => void;
  onClose?: () => void;
};

const ITEM_HEIGHT = 40;

function CustomMultiSelectDropdown(props: CustomMultiSelectDropdownProps) {
  const {
    id,
    data,
    label,
    placeholder = 'Select...',
    containerStyle,
    labelStyle,
    errorStyle,
    value = [],
    onChange,
    error,
    touched,
    searchable = true,
    showClear = true,
    maxVisibleItems = 6,
    showSelectAll = true,
    selectAllLabel = 'Select All',
    mode = 'BADGE',
    onOpen,
    onClose,
  } = props;

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const animatedHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const unsub = dropdownManager.subscribe((openedId: string) => {
      if (openedId !== id) {
        setOpen(false);
        animate(0);
        onClose?.();
      }
    });

    return unsub;
  }, [id]);

  const toggle = () => {
    Keyboard.dismiss();
    const newState = !open;
    setOpen(newState);

    if (newState) {
      const itemsToShow =
        searchable && search?.trim() ? filteredData : data || [];
      const itemCount = Math.min(itemsToShow.length, maxVisibleItems || 6);

      const height =
        itemCount * ITEM_HEIGHT +
        (searchable ? 45 : 0) +
        (showSelectAll ? 45 : 0);

      animate(height);
      dropdownManager.open(id);
      onOpen?.();
    } else {
      animate(0);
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

  const filteredData = useMemo(() => {
    if (!searchable || !search?.trim()) {
      return data || [];
    }
    const query = search?.toLowerCase() || '';
    return (
      data?.filter(item => item?.label?.toLowerCase()?.includes(query)) || []
    );
  }, [data, search, searchable]);

  // Update height when filtered data changes (for search functionality)
  useEffect(() => {
    if (open) {
      const itemsToShow =
        searchable && search?.trim() ? filteredData : data || [];
      const itemCount = Math.min(itemsToShow.length, maxVisibleItems || 6);

      const height =
        itemCount * ITEM_HEIGHT +
        (searchable ? 45 : 0) +
        (showSelectAll ? 45 : 0);

      animate(height);
    }
  }, [
    filteredData.length,
    open,
    search,
    searchable,
    showSelectAll,
    maxVisibleItems,
  ]);

  const selectedItems = useMemo(() => {
    return data?.filter(item => value?.includes(item?.value)) || [];
  }, [data, value]);

  const isSelected = (itemValue: string) => {
    return value?.includes(itemValue) || false;
  };

  const isAllSelected = () => {
    if (!filteredData || filteredData.length === 0) return false;
    return filteredData.every(item => value?.includes(item?.value));
  };

  const handleSelectAll = () => {
    if (isAllSelected()) {
      const filteredValues = filteredData?.map(item => item?.value) || [];
      const newValue = (value || []).filter(v => !filteredValues.includes(v));
      onChange(newValue);
    } else {
      const filteredValues = filteredData?.map(item => item?.value) || [];
      const newValue = [...new Set([...(value || []), ...filteredValues])];
      onChange(newValue);
    }
  };

  const handleSelect = (itemValue: string) => {
    let newVal = [...(value || [])];

    if (newVal.includes(itemValue)) {
      newVal = newVal.filter(v => v !== itemValue);
    } else {
      newVal.push(itemValue);
    }

    onChange(newVal);
  };

  const clearSelection = () => {
    onChange([]);
    setSearch('');
  };

  const handleRemoveBadge = (itemValue: string) => {
    const newValue = (value || []).filter(v => v !== itemValue);
    onChange(newValue);
  };

  const selectedLabel = () => {
    if (!value || value.length === 0) {
      return placeholder;
    }

    if (value.length === 1) {
      return selectedItems?.[0]?.label || placeholder;
    }

    return `${value.length} selected`;
  };

  const renderBadges = () => {
    if (mode !== 'BADGE' || !selectedItems || selectedItems.length === 0) {
      return null;
    }

    if (selectedItems.length === 1) {
      const item = selectedItems[0];
      return (
        <View style={styles.badgesContainer}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.badge}
            onPress={() => handleRemoveBadge(item?.value)}>
            <Text style={styles.badgeText}>{item?.label}</Text>
          </TouchableOpacity>
        </View>
      );
    }

    const firstItem = selectedItems[0];
    const remainingCount = (selectedItems?.length || 0) - 1;

    return (
      <View style={styles.badgesContainer}>
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.badge}
          onPress={() => handleRemoveBadge(firstItem.value)}>
          <Text style={styles.badgeText}>{firstItem.label}</Text>
        </TouchableOpacity>
        <View style={styles.countBadge}>
          <Text style={styles.countBadgeText}>+{remainingCount}</Text>
        </View>
      </View>
    );
  };

  const showError = touched && error;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}

      <TouchableOpacity
        activeOpacity={0.9}
        onPress={toggle}
        style={[styles.dropdownTrigger, showError && styles.errorContainer]}>
        <View style={styles.triggerContent}>
          {mode === 'BADGE' && value && value.length > 0 ? (
            <View style={styles.triggerBadgesContainer}>{renderBadges()}</View>
          ) : (
            <Text
              style={[
                styles.triggerText,
                (!value || value.length === 0) && styles.placeholderText,
              ]}>
              {selectedLabel()}
            </Text>
          )}
        </View>

        {showClear && value && value.length > 0 && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={clearSelection}
            style={styles.clearButton}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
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

        {showSelectAll && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleSelectAll}
            style={styles.selectAllContainer}>
            <View
              style={[
                styles.checkbox,
                isAllSelected() && styles.checkboxSelected,
              ]}>
              {isAllSelected() && <View style={styles.checkboxInner} />}
            </View>
            <Text style={styles.selectAllText}>{selectAllLabel}</Text>
          </TouchableOpacity>
        )}

        <FlatList
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
          data={filteredData || []}
          keyExtractor={item => item?.value || ''}
          contentContainerStyle={styles.listContent}
          renderItem={({item}) => (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => handleSelect(item?.value)}
              style={[
                styles.listItem,
                isSelected(item?.value) && styles.listItemSelected,
              ]}>
              <View style={styles.listItemContent}>
                <View
                  style={[
                    styles.checkbox,
                    isSelected(item?.value) && styles.checkboxSelected,
                  ]}>
                  {isSelected(item?.value) && (
                    <View style={styles.checkboxInner} />
                  )}
                </View>
                <Text
                  style={[
                    styles.listItemText,
                    isSelected(item?.value) && styles.listItemTextSelected,
                  ]}>
                  {item?.label}
                </Text>
              </View>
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
  triggerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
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
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
  },
  triggerBadgesContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLighter,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: fonts.MONASANS_MEDIUM,
    color: colors.primary,
  },
  countBadge: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 4,
  },
  countBadgeText: {
    fontSize: 12,
    fontFamily: fonts.MONASANS_MEDIUM,
    color: colors.white,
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
    transform: [{rotate: '180deg'}],
  },
  dropdownList: {
    overflow: 'hidden',
    borderColor: colors.border,
    borderRadius: 8,
    marginTop: 5,
    backgroundColor: colors.white,
  },
  searchInput: {
    padding: 8,
    borderBottomWidth: 1,
    borderColor: colors.lightestGray,
    fontSize: 14,
    fontFamily: fonts.MONASANS_REGULAR,
    color: colors.text,
  },
  selectAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: colors.lightestGray,
    backgroundColor: colors.lightestGray,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  checkboxInner: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: colors.white,
  },
  selectAllText: {
    fontSize: 14,
    fontFamily: fonts.MONASANS_MEDIUM,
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
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 0,
  },
  listItemText: {
    flex: 1,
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

export default CustomMultiSelectDropdown;
