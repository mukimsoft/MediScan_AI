import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function RoleSelectionScreen() {
  const router = useRouter();

  // নেভিগেশন হ্যান্ডলার ফাংশন
  const handleRoleSelect = (role: 'patient' | 'doctor') => {
    console.log(`Role selected: ${role}`);
    
    try {
      // ✅ সঠিক পদ্ধতি: Expo Router সিনট্যাক্স
      router.push({
        pathname: '/auth/login',
        params: { role }
      });
    } catch (error) {
      console.error('Navigation error:', error);
      // Fallback navigation
      router.push({
        pathname: '/auth/login',
        params: { role }
      });
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>MediScan AI</Text>
        <Text style={styles.subtitle}>Select your role to continue</Text>
      </View>

      <View style={styles.options}>
        {/* Patient Card */}
        <TouchableOpacity
          style={styles.optionCard}
          onPress={() => handleRoleSelect('patient')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#83C5BE' }]}>
            <Text style={styles.icon}>👤</Text>
          </View>
          <Text style={styles.optionTitle}>Patient</Text>
          <Text style={styles.optionDescription}>
            Get AI-powered symptom analysis and connect with doctors
          </Text>
        </TouchableOpacity>

        {/* Doctor Card */}
        <TouchableOpacity
          style={styles.optionCard}
          onPress={() => handleRoleSelect('doctor')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#006D77' }]}>
            <Text style={styles.icon}>👨‍⚕️</Text>
          </View>
          <Text style={styles.optionTitle}>Doctor</Text>
          <Text style={styles.optionDescription}>
            Manage appointments and review patient cases
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA', // Hardcoded background
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#006D77', // Hardcoded primary
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666', // Hardcoded text light
    textAlign: 'center',
  },
  options: {
    gap: 20,
  },
  optionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    fontSize: 40,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  optionDescription: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
  },
});