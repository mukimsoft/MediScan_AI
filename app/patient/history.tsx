import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, fontSize, borderRadius } from '@/constants/theme';
import Icon from '@expo/vector-icons/MaterialIcons';

// Mock AI Response Data
const MOCK_AI_RESULTS = [
  {
    id: 1,
    name: "Viral Fever",
    probability: 85,
    description: "A common viral infection causing high fever and body pain.",
    symptoms: ["Fever", "Body Pain", "Headache", "Fatigue"],
    treatment: ["Rest adequately", "Take Paracetamol", "Stay hydrated"],
    prevention: ["Maintain hygiene", "Avoid crowded places"]
  },
  {
    id: 2,
    name: "Dengue",
    probability: 60,
    description: "A mosquito-borne viral disease causing severe flu-like illness.",
    symptoms: ["High Fever", "Eye Pain", "Rash", "Nausea"],
    treatment: ["Hospitalization if severe", "Fluid replacement"],
    prevention: ["Use mosquito nets", "Apply repellents"]
  },
  {
    id: 3,
    name: "Malaria",
    probability: 40,
    description: "A serious disease caused by a parasite transmitted through mosquito bites.",
    symptoms: ["Chills", "Sweating", "Nausea", "Vomiting"],
    treatment: ["Antimalarial drugs", "Medical supervision"],
    prevention: ["Mosquito control", "Prophylactic medication"]
  }
];

export default function ChatScreen() {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleSend = () => {
    if (!message.trim()) return;
    // Simulate AI processing
    setTimeout(() => {
      setShowResults(true);
      setMessage('');
    }, 1000);
  };

  const handleDiagnosisClick = (item: any) => {
    console.log("🚀 Sending Data to Details:", item);
    
    router.push({
      pathname: '/patient/disease-details',
      params: {
        disease: JSON.stringify(item) // 👇 Critical: Stringify the object
      }
    });
  };

  const renderMessage = () => {
    if (!showResults) return null;

    return (
      <View style={styles.resultsContainer}>
        <Text style={styles.aiHeader}>AI Analysis Results:</Text>
        {MOCK_AI_RESULTS.map((result) => (
          <TouchableOpacity 
            key={result.id}
            style={styles.resultCard}
            onPress={() => handleDiagnosisClick(result)}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.diseaseName}>{result.name}</Text>
              <View style={[styles.badge, { backgroundColor: result.probability > 70 ? colors.success : colors.warning }]}>
                <Text style={styles.badgeText}>{result.probability}%</Text>
              </View>
            </View>
            <Text style={styles.description}>{result.description}</Text>
            <Text style={styles.tapHint}>Tap to view details & book appointment</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Icon name="smart-toy" size={24} color={colors.primary} />
            <Text style={styles.headerTitle}>AI Health Assistant</Text>
          </View>

          {/* Messages Area */}
          <FlatList
            data={[]}
            renderItem={() => null}
            ListHeaderComponent={
              <>
                <View style={styles.userMessage}>
                  <Text style={styles.messageText}>{message || "Describe your symptoms..."}</Text>
                </View>
                {renderMessage()}
              </>
            }
            contentContainerStyle={styles.chatContent}
          />

          {/* Input Area */}
          {!showResults && (
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Type your symptoms here..."
                value={message}
                onChangeText={setMessage}
                multiline
              />
              <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                <Icon name="send" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTitle: { marginLeft: spacing.sm, fontSize: fontSize.lg, fontWeight: 'bold', color: colors.text },
  chatContent: { padding: spacing.md },
  userMessage: { alignSelf: 'flex-end', backgroundColor: colors.primary, padding: spacing.md, borderRadius: borderRadius.lg, marginBottom: spacing.md, maxWidth: '80%' },
  messageText: { color: '#fff' },
  resultsContainer: { marginTop: spacing.md },
  aiHeader: { fontSize: fontSize.md, fontWeight: 'bold', color: colors.text, marginBottom: spacing.sm },
  resultCard: { backgroundColor: colors.surface, padding: spacing.md, borderRadius: borderRadius.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  diseaseName: { fontSize: fontSize.md, fontWeight: 'bold', color: colors.text },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: '#fff', fontSize: fontSize.xs, fontWeight: 'bold' },
  description: { fontSize: fontSize.sm, color: colors.textLight, marginBottom: spacing.xs },
  tapHint: { fontSize: fontSize.xs, color: colors.primary, fontStyle: 'italic' },
  inputContainer: { flexDirection: 'row', padding: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.surface },
  input: { flex: 1, backgroundColor: colors.background, borderRadius: borderRadius.full, paddingHorizontal: spacing.md, paddingVertical: 10, maxHeight: 100 },
  sendButton: { marginLeft: spacing.sm, backgroundColor: colors.primary, width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
});