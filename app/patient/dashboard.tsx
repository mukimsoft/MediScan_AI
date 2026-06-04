import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { analyzeSymptoms } from '@/services/gemini';
import { colors, spacing, fontSize, borderRadius } from '@/constants/theme';
import Icon from '@expo/vector-icons/MaterialIcons';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  diseases?: any[];
}

export default function DashboardScreen() {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const result = await analyzeSymptoms(input);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: formatAnalysisResult(result),
        sender: 'ai',
        timestamp: new Date(),
        diseases: result.diseases,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      Alert.alert('Error', 'Failed to analyze symptoms. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatAnalysisResult = (result: any) => {
    let text = '🔍 **Analysis Results:**\n\n';
    result.diseases.forEach((disease: any, index: number) => {
      text += `${index + 1}. **${disease.name}** - ${disease.probability}%\n`;
    });
    text += `\n⚠️ Urgency: ${result.urgency.toUpperCase()}\n`;
    text += '\n💡 Recommendations:\n';
    result.recommendations.forEach((rec: string) => {
      text += `• ${rec}\n`;
    });
    return text;
  };

  const handleDiseasePress = (disease: any) => {
    router.push({
      pathname: '/patient/disease-details',
      params: { disease: JSON.stringify(disease) },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Symptom Checker</Text>
        <Text style={styles.headerSubtitle}>Describe your symptoms</Text>
      </View>

      <ScrollView
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.length === 0 && (
          <View style={styles.emptyState}>
            <Icon name="medical-services" size={64} color={colors.secondary} />
            <Text style={styles.emptyText}>
              Describe your symptoms and I'll help identify possible conditions
            </Text>
            <Text style={styles.exampleText}>
              Example: "I have fever and body pain"
            </Text>
          </View>
        )}

        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageBubble,
              message.sender === 'user' ? styles.userBubble : styles.aiBubble,
            ]}
          >
            <Text
              style={message.sender === 'user' ? styles.userText : styles.aiText}
            >
              {message.text}
            </Text>

            {message.diseases && (
              <View style={styles.diseaseList}>
                {message.diseases.map((disease, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.diseaseItem}
                    onPress={() => handleDiseasePress(disease)}
                  >
                    <Text style={styles.diseaseName}>{disease.name}</Text>
                    <Text style={styles.diseaseProbability}>
                      {disease.probability}%
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        ))}

        {loading && (
          <View style={[styles.messageBubble, styles.aiBubble]}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.aiText}>Analyzing...</Text>
          </View>
        )}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type your symptoms..."
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.sendButton, !input.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!input.trim() || loading}
        >
          <Icon name="send" size={24} color={colors.white} />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textLight,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl * 2,
    gap: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.textLight,
    textAlign: 'center',
  },
  exampleText: {
    fontSize: fontSize.sm,
    color: colors.secondary,
    fontStyle: 'italic',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
    borderBottomRightRadius: borderRadius.sm,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderBottomLeftRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  userText: {
    color: colors.white,
    fontSize: fontSize.md,
  },
  aiText: {
    color: colors.text,
    fontSize: fontSize.md,
    lineHeight: 20,
  },
  diseaseList: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  diseaseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.accent,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  diseaseName: {
    color: colors.text,
    fontWeight: '600',
  },
  diseaseProbability: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    fontSize: fontSize.md,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.border,
  },
});