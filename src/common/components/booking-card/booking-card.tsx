/**
 * Reusable booking card: status badge, date, optional address.
 * Optionally pressable for navigation to booking detail.
 */
import { Calendar, ChevronRight, MapPin } from 'lucide-react-native';
import React from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../contexts/theme-context';
import type { Booking, BookingStatus } from '../../data/models/domain';
import RNText from '../rn-text';
import { styles } from './styles';

function formatStatus(status: BookingStatus): string {
  return status.replace(/_/g, ' ');
}

function formatDate(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getStatusPillColors(
  status: BookingStatus,
  theme: { primary: string; text: string; textTertiary: string },
): { bg: string; text: string } {
  switch (status) {
    case 'pending':
      return { bg: theme.primary + '22', text: theme.primary };
    case 'confirmed':
    case 'in_progress':
      return { bg: theme.primary + '28', text: theme.primary };
    case 'completed':
      return { bg: theme.primary + '18', text: theme.primary };
    case 'cancelled':
      return { bg: theme.textTertiary + '28', text: theme.textTertiary };
    default:
      return { bg: theme.primary + '18', text: theme.primary };
  }
}

export interface BookingCardProps {
  booking: Booking;
  onPress?: () => void;
}

export function BookingCard({ booking, onPress }: BookingCardProps) {
  const { theme } = useTheme();
  const pill = getStatusPillColors(booking.status, theme);
  const hasAddress = Boolean(booking.address?.trim());

  const content = (
    <>
      <View style={styles.topRow}>
        <View style={[styles.statusPill, { backgroundColor: pill.bg }]}>
          <RNText style={[styles.statusLabel, { color: pill.text }]}>
            {formatStatus(booking.status)}
          </RNText>
        </View>
        {onPress && <ChevronRight size={20} color={theme.textTertiary} strokeWidth={2} />}
      </View>
      <View style={styles.dateRow}>
        <Calendar size={16} color={theme.textSecondary} strokeWidth={2} />
        <RNText style={[styles.dateText, { color: theme.textSecondary }]}>
          {formatDate(booking.startAt)}
        </RNText>
      </View>
      {hasAddress && (
        <View style={styles.addressRow}>
          <MapPin size={14} color={theme.textTertiary} strokeWidth={2} />
          <RNText style={[styles.addressText, { color: theme.textTertiary }]} numberOfLines={2}>
            {booking.address}
          </RNText>
        </View>
      )}
    </>
  );

  const cardStyle = [styles.card, { backgroundColor: theme.surface, borderColor: theme.border }];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [cardStyle, pressed && { opacity: 0.85 }]}
        accessibilityRole="button"
        accessibilityLabel={`Booking ${formatStatus(booking.status)}, ${formatDate(
          booking.startAt,
        )}`}>
        {content}
      </Pressable>
    );
  }

  return <View style={cardStyle}>{content}</View>;
}

export default BookingCard;
