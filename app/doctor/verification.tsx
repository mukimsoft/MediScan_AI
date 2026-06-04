import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { colors, spacing, fontSize, borderRadius } from '@/constants/theme';
import Icon from '@expo/vector-icons/MaterialIcons';

export default function DoctorVerificationScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    specialization: '',
    experience: '',
    hospital: '',
    licenseNumber: '',
    email: '',
    phone: '',
  });
  const [documents, setDocuments] = useState<any>(null);

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
      });

      if (result.assets && result.assets.length > 0) {
        setDocuments(result.assets[0]);
        Alert.alert('Success', 'Document selected successfully');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const handleSubmit = async () => {
    const { fullName, specialization, experience, licenseNumber } = formData;

    if (!fullName || !specialization || !experience || !licenseNumber) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (!documents) {
      Alert.alert('Error', 'Please upload your medical license');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      Alert.alert(
        'Submission Successful',
        'Your verification request has been submitted.'
      );
      setLoading(false);
      router.replace('/auth/login');
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Icon name="verified-user" size={64} color={colors.primary} />
          <Text style={styles.title}>Doctor Verification</Text>
          <Text style={styles.subtitle}>
            Please provide your credentials for verification
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.fullName}
              onChangeText={(text) => setFormData({ ...formData, fullName: text })}
              placeholder="Dr. John Doe"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Specialization *</Text>
            <TextInput
              style={styles.input}
              value={formData.specialization}
              onChangeText={(text) => setFormData({ ...formData, specialization: text })}
              placeholder="Cardiologist, Neurologist, etc."
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Years of Experience *</Text>
            <TextInput
              style={styles.input}
              value={formData.experience}
              onChangeText={(text) => setFormData({ ...formData, experience: text })}
              placeholder="10"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Hospital/Clinic Name</Text>
            <TextInput
              style={styles.input}
              value={formData.hospital}
              onChangeText={(text) => setFormData({ ...formData, hospital: text })}
              placeholder="Hospital name"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Medical License Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.licenseNumber}
              onChangeText={(text) => setFormData({ ...formData, licenseNumber: text })}
              placeholder="License number"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email *</Text>
            <TextInput
              style={styles.input}
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              placeholder="doctor@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={formData.phone}
              onChangeText={(text) => setFormData({ ...formData, phone: text })}
              placeholder="+880 1XXXXXXXXX"
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Upload Medical License (PDF) *</Text>
            <TouchableOpacity style={styles.uploadButton} onPress={handlePickDocument}>
              <Icon name="upload-file" size={24} color={colors.primary} />
              <Text style={styles.uploadButtonText}>
                {documents ? documents.name : 'Choose File'}
              </Text>
            </TouchableOpacity>
            {documents && (
              <Text style={styles.fileInfo}>Selected: {documents.name}</Text>
            )}
          </View>

          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? 'Submitting...' : 'Submit for Verification'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  header: {
    backgroundColor: colors.surface,
    padding: spacing.xl,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { fontSize: fontSize.xxl, fontWeight: 'bold', color: colors.text, marginTop: spacing.md },
  subtitle: { fontSize: fontSize.md, color: colors.textLight, textAlign: 'center', marginTop: spacing.sm },
  form: { padding: spacing.lg },
  inputGroup: { marginBottom: spacing.md },
  label: { fontSize: fontSize.sm, fontWeight: '600', color: colors.text, marginBottom: spacing.xs },
  input: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSize.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    gap: spacing.sm,
  },
  uploadButtonText: { color: colors.primary, fontSize: fontSize.md, flex: 1 },
  fileInfo: { fontSize: fontSize.xs, color: colors.success, marginTop: spacing.xs },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  submitButtonDisabled: { opacity: 0.6 },
  submitButtonText: { color: colors.white, fontSize: fontSize.md, fontWeight: '600' },
  cancelText: { textAlign: 'center', color: colors.textLight, marginTop: spacing.md },
});