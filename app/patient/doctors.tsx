import { View, Text, FlatList, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors, spacing, fontSize, borderRadius } from '@/constants/theme';
import Icon from '@expo/vector-icons/MaterialIcons';
import { useState, useEffect } from 'react';

const ALL_DOCTORS = [
  { id: '1', name: 'Dr. Rahman Khan', specialty: 'General Physician', experience: '10 Years', rating: 4.8, image: 'https://via.placeholder.com/100' },
  { id: '2', name: 'Dr. Fatema Ahmed', specialty: 'Cardiologist', experience: '15 Years', rating: 4.9, image: 'https://via.placeholder.com/100' },
  { id: '3', name: 'Dr. Ali Hassan', specialty: 'Infectious Disease Specialist', experience: '12 Years', rating: 4.7, image: 'https://via.placeholder.com/100' },
  { id: '4', name: 'Dr. Nusrat Jahan', specialty: 'Internal Medicine Specialist', experience: '8 Years', rating: 4.6, image: 'https://via.placeholder.com/100' },
];

export default function DoctorsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const [doctors, setDoctors] = useState(ALL_DOCTORS);
  const [filterSpecialty, setFilterSpecialty] = useState<string>('');

  useEffect(() => {
    if (params.specialist) {
      try {
        const specialties = JSON.parse(params.specialist as string);
        const diseaseName = params.disease as string;
        
        console.log("🔍 Filtering for:", specialties, "Disease:", diseaseName);
        
        // Filter doctors based on specialty
        const filtered = ALL_DOCTORS.filter(doc => 
          specialties.some((spec: string) => doc.specialty.includes(spec))
        );
        
        setDoctors(filtered.length > 0 ? filtered : ALL_DOCTORS);
        setFilterSpecialty(diseaseName);
      } catch (e) {
        console.error("❌ Filter Error:", e);
      }
    }
  }, [params]);

  const handleBook = (doctor: any) => {
    alert(`Booking appointment with ${doctor.name} for ${filterSpecialty || 'General Checkup'}`);
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.specialty}>{item.specialty}</Text>
        <View style={styles.meta}>
          <Icon name="star" size={14} color="#FFD700" />
          <Text style={styles.rating}>{item.rating} • {item.experience} Exp.</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.bookBtn} onPress={() => handleBook(item)}>
        <Text style={styles.bookBtnText}>Book</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {filterSpecialty ? `Doctors for ${filterSpecialty}` : 'Available Doctors'}
        </Text>
      </View>
      <FlatList
        data={doctors}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>No specialists found for this condition.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.text },
  listContent: { padding: spacing.md },
  card: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: borderRadius.lg, padding: spacing.md, marginBottom: spacing.md, alignItems: 'center' },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: spacing.md },
  info: { flex: 1 },
  name: { fontSize: fontSize.md, fontWeight: 'bold', color: colors.text },
  specialty: { fontSize: fontSize.sm, color: colors.primary, marginBottom: 4 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontSize: fontSize.xs, color: colors.textLight },
  bookBtn: { backgroundColor: colors.primary, paddingHorizontal: 12, paddingVertical: 8, borderRadius: borderRadius.sm },
  bookBtnText: { color: '#fff', fontSize: fontSize.sm, fontWeight: '600' },
  emptyText: { textAlign: 'center', padding: 20, color: colors.textLight },
});