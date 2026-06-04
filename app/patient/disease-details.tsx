import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, SafeAreaView, Alert } from 'react-native';
import { colors, spacing, fontSize, borderRadius } from '@/constants/theme';
import Icon from '@expo/vector-icons/MaterialIcons';
import { useState, useEffect } from 'react';

// ✅ Dummy Data for different diseases
const DISEASE_DATABASE = {
  "Viral Fever": {
    description: "A common viral infection causing high fever and body pain.",
    symptoms: ["High Fever", "Body Pain", "Headache", "Fatigue"],
    treatment: ["Rest", "Paracetamol", "Hydration"],
    prevention: ["Hygiene", "Avoid Crowds"],
    specialists: ["General Physician", "Internal Medicine Specialist"]
  },
  "Dengue": {
    description: "A mosquito-borne viral disease causing severe flu-like illness.",
    symptoms: ["High Fever", "Eye Pain", "Rash", "Nausea"],
    treatment: ["Hospitalization if severe", "Fluids"],
    prevention: ["Mosquito Nets", "Repellents"],
    specialists: ["Infectious Disease Specialist", "General Physician"]
  },
  "Malaria": {
    description: "A serious disease caused by a parasite transmitted through mosquito bites.",
    symptoms: ["Chills", "Sweating", "Nausea", "Vomiting"],
    treatment: ["Antimalarial drugs"],
    prevention: ["Mosquito Control"],
    specialists: ["Infectious Disease Specialist", "Tropical Medicine Specialist"]
  },
  "Default": {
    description: "No specific data available. Please consult a doctor.",
    symptoms: ["Symptoms vary"],
    treatment: ["Consult a specialist"],
    prevention: ["Stay healthy"],
    specialists: ["General Physician"]
  }
};

export default function DiseaseDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const [diseaseName, setDiseaseName] = useState<string>("Viral Fever"); // Default
  const [probability, setProbability] = useState<number>(85);
  const [details, setDetails] = useState<any>(DISEASE_DATABASE["Viral Fever"]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Force stop loading after 1.5 seconds no matter what
    const timer = setTimeout(() => {
      setLoading(false);
      console.log("⏱️ Loading Finished");
    }, 1500);

    try {
      if (params.disease) {
        const parsed = JSON.parse(params.disease as string);
        const name = parsed.name || "Viral Fever";
        const prob = parsed.probability || 85;
        
        setDiseaseName(name);
        setProbability(prob);

        // Find details from database or use default
        const diseaseData = DISEASE_DATABASE[name] || DISEASE_DATABASE["Default"];
        setDetails(diseaseData);
        
        console.log("✅ Loaded Data for:", name);
      }
    } catch (e) {
      console.error("❌ Error parsing params:", e);
    }

    return () => clearTimeout(timer);
  }, [params]);

  // Handle Booking Appointment
  const handleBookAppointment = () => {
    const specialists = details.specialists || ["General Physician"];
    
    // Navigate to doctors screen with specialist filter
    router.push({
      pathname: '/patient/doctors',
      params: {
        specialist: JSON.stringify(specialists),
        disease: diseaseName
      }
    });
  };

  // 1. Loading Screen
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Analyzing symptoms...</Text>
      </View>
    );
  }

  // 2. Main Content
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Diagnosis Result</Text>
          <View style={{ width: 24 }} /> 
        </View>

        {/* Result Card */}
        <View style={styles.resultCard}>
          <Text style={styles.diseaseName}>{diseaseName}</Text>
          <View style={[styles.badge, { backgroundColor: probability > 70 ? colors.success : colors.warning }]}>
            <Icon name="info" size={16} color="#fff" />
            <Text style={styles.badgeText}>{probability}% Match</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.sectionText}>{details.description}</Text>
        </View>

        {/* Symptoms */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Symptoms</Text>
          {details.symptoms.map((s: string, i: number) => (
            <View key={i} style={styles.listItem}>
              <Icon name="circle" size={8} color={colors.primary} style={styles.bullet} />
              <Text style={styles.listText}>{s}</Text>
            </View>
          ))}
        </View>

        {/* Treatment */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommendations</Text>
          {details.treatment.map((t: string, i: number) => (
            <View key={i} style={styles.listItem}>
              <Icon name="check-circle-outline" size={20} color={colors.success} style={styles.icon} />
              <Text style={styles.listText}>{t}</Text>
            </View>
          ))}
        </View>

        {/* Book Button */}
        <TouchableOpacity 
          style={styles.bookButton}
          onPress={handleBookAppointment}
        >
          <Icon name="event-available" size={20} color={colors.white} />
          <Text style={styles.bookButtonText}>Book Appointment with Specialist</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingBottom: 20 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  loadingText: { marginTop: 15, color: colors.textLight, fontSize: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  resultCard: { backgroundColor: colors.primary, padding: 20, alignItems: 'center', borderBottomLeftRadius: 25, borderBottomRightRadius: 25, marginBottom: 20 },
  diseaseName: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 10 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, gap: 6 },
  badgeText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  section: { backgroundColor: colors.surface, marginHorizontal: 15, marginBottom: 15, padding: 15, borderRadius: 15 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 10 },
  sectionText: { fontSize: 14, color: colors.textLight, lineHeight: 22 },
  listItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  bullet: { marginTop: 6, marginRight: 8 },
  icon: { marginRight: 8, marginTop: 2 },
  listText: { fontSize: 14, color: colors.text, flex: 1 },
  bookButton: { flexDirection: 'row', backgroundColor: colors.primary, padding: 15, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginHorizontal: 15, gap: 8, marginBottom: 20 },
  bookButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});