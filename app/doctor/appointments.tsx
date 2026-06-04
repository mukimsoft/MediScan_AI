import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { colors, spacing, fontSize, borderRadius } from '@/constants/theme';
import Icon from '@expo/vector-icons/MaterialIcons';

// ✅ Mock Data Defined Here
const MOCK_APPOINTMENTS = [
  {
    id: '1',
    patientName: 'John Smith',
    date: '2024-04-20',
    time: '10:00 AM',
    reason: 'Fever, Body pain',
    status: 'pending',
  },
  {
    id: '2',
    patientName: 'Sarah Johnson',
    date: '2024-04-20',
    time: '11:30 AM',
    reason: 'Headache',
    status: 'completed',
  },
];

export default function AppointmentsScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Appointments</Text>
          <View style={styles.searchContainer}>
            <Icon name="search" size={24} color={colors.textLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search patients"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <FlatList
          data={MOCK_APPOINTMENTS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <Text style={styles.patientName}>{item.patientName}</Text>
              <Text style={styles.detail}>{item.date} - {item.time}</Text>
              <Text style={styles.reason}>{item.reason}</Text>
              <View style={[styles.statusBadge, { 
                backgroundColor: item.status === 'completed' ? colors.success : colors.warning 
              }]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  header: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.text, marginBottom: spacing.md },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
  },
  searchInput: { flex: 1, marginLeft: spacing.sm, fontSize: fontSize.md },
  listContent: { padding: spacing.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  patientName: { fontSize: fontSize.md, fontWeight: '600', color: colors.text },
  detail: { fontSize: fontSize.sm, color: colors.textLight, marginTop: 4 },
  reason: { fontSize: fontSize.sm, color: colors.primary, marginTop: 4 },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  statusText: { color: '#fff', fontSize: fontSize.xs, fontWeight: '600' },
});