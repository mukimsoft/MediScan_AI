// Mock AI responses for testing (no API key needed)

export interface DiseasePrediction {
  name: string;
  probability: number;
  description?: string;
  symptoms?: string[];
  treatments?: string[];
}

export interface AIAnalysisResult {
  diseases: DiseasePrediction[];
  recommendations: string[];
  urgency: 'low' | 'medium' | 'high';
}

// Mock database of symptoms and diseases
const mockDiseaseDatabase: Record<string, DiseasePrediction[]> = {
  'fever': [
    {
      name: 'Viral Fever',
      probability: 75,
      description: 'A common viral infection that can cause fever, body aches, and fatigue.',
      symptoms: ['High temperature', 'Body aches', 'Fatigue', 'Headache'],
      treatments: ['Rest', 'Drink plenty of fluids', 'Take paracetamol', 'Monitor temperature']
    },
    {
      name: 'Influenza (Flu)',
      probability: 60,
      description: 'A respiratory illness caused by influenza viruses.',
      symptoms: ['Fever', 'Cough', 'Sore throat', 'Runny nose'],
      treatments: ['Antiviral medications', 'Rest', 'Fluids', 'Pain relievers']
    },
    {
      name: 'Dengue Fever',
      probability: 45,
      description: 'A mosquito-borne tropical disease caused by the dengue virus.',
      symptoms: ['High fever', 'Severe headache', 'Pain behind the eyes', 'Joint pain'],
      treatments: ['Pain relievers', 'IV fluids', 'Rest', 'Medical monitoring']
    }
  ],
  'pain': [
    {
      name: 'Muscle Strain',
      probability: 70,
      description: 'Injury to muscle or tendon causing pain and inflammation.',
      symptoms: ['Muscle pain', 'Swelling', 'Limited movement', 'Bruising'],
      treatments: ['RICE (Rest, Ice, Compression, Elevation)', 'Pain relievers', 'Gentle stretching']
    },
    {
 name: 'Arthritis',
      probability: 55,
      description: 'Inflammation of one or more joints causing pain and stiffness.',
      symptoms: ['Joint pain', 'Stiffness', 'Swelling', 'Decreased range of motion'],
      treatments: ['Physical therapy', 'Anti-inflammatory medications', 'Exercise', 'Weight management']
    },
    {
      name: 'Fibromyalgia',
      probability: 40,
      description: 'A disorder characterized by widespread musculoskeletal pain.',
      symptoms: ['Widespread pain', 'Fatigue', 'Sleep problems', 'Memory issues'],
      treatments: ['Pain medications', 'Exercise', 'Stress management', 'Sleep hygiene']
    }
  ],
  'headache': [
    {
      name: 'Tension Headache',
      probability: 80,
      description: 'The most common type of headache caused by muscle tension.',
      symptoms: ['Dull aching pain', 'Tightness across forehead', 'Neck pain', 'Stress'],
      treatments: ['Pain relievers', 'Stress management', 'Regular sleep', 'Hydration']
    },
    {
      name: 'Migraine',
      probability: 65,
      description: 'A headache of varying intensity, often accompanied by nausea.',
      symptoms: ['Throbbing pain', 'Nausea', 'Light sensitivity', 'Sound sensitivity'],
      treatments: ['Migraine medications', 'Rest in dark room', 'Avoid triggers', 'Preventive medications']
    },
    {
      name: 'Sinus Headache',
      probability: 50,
      description: 'Headache caused by sinus inflammation or infection.',
      symptoms: ['Facial pressure', 'Pain in forehead', 'Nasal congestion', 'Fever'],
      treatments: ['Decongestants', 'Pain relievers', 'Steam inhalation', 'Antibiotics if bacterial']
    }
  ],
  'cough': [
    {
      name: 'Common Cold',
      probability: 75,
      description: 'A viral infection of the upper respiratory tract.',
      symptoms: ['Runny nose', 'Cough', 'Sneezing', 'Sore throat'],
      treatments: ['Rest', 'Fluids', 'Over-the-counter cold medicine', 'Salt water gargle']
    },
    {
      name: 'Bronchitis',
      probability: 60,
      description: 'Inflammation of the lining of bronchial tubes.',
      symptoms: ['Persistent cough', 'Mucus production', 'Fatigue', 'Chest discomfort'],
      treatments: ['Cough suppressants', 'Bronchodilators', 'Rest', 'Humidifier']
    },
    {
      name: 'Allergies',
      probability: 55,
      description: 'Immune system reaction to airborne allergens.',
      symptoms: ['Sneezing', 'Cough', 'Itchy eyes', 'Runny nose'],
      treatments: ['Antihistamines', 'Avoid allergens', 'Nasal sprays', 'Immunotherapy']
    }
  ],
  'stomach': [
    {
      name: 'Gastritis',
      probability: 70,
      description: 'Inflammation of the stomach lining.',
      symptoms: ['Stomach pain', 'Nausea', 'Vomiting', 'Bloating'],
      treatments: ['Antacids', 'Avoid spicy food', 'Proton pump inhibitors', 'Dietary changes']
    },
    {
      name: 'Food Poisoning',
      probability: 65,
      description: 'Illness caused by eating contaminated food.',
      symptoms: ['Nausea', 'Vomiting', 'Diarrhea', 'Abdominal pain'],
      treatments: ['Hydration', 'Rest', 'BRAT diet', 'Anti-diarrheal medications']
    },
    {
      name: 'Gastroenteritis',
      probability: 60,
      description: 'Inflammation of stomach and intestines.',
      symptoms: ['Watery diarrhea', 'Cramps', 'Nausea', 'Fever'],
      treatments: ['Fluids', 'Electrolytes', 'Rest', 'Gradual food reintroduction']
    }
  ]
};

// Default responses for unmatched symptoms
const defaultResponses: DiseasePrediction[] = [
  {
    name: 'General Malaise',
    probability: 50,
    description: 'A general feeling of discomfort or unease.',
    symptoms: ['Fatigue', 'Mild discomfort', 'Low energy'],
    treatments: ['Rest', 'Hydration', 'Balanced diet', 'Monitor symptoms']
  },
  {
    name: 'Stress/Anxiety',
    probability: 40,
    description: 'Physical symptoms caused by stress or anxiety.',
    symptoms: ['Fatigue', 'Muscle tension', 'Sleep disturbance', 'Irritability'],
    treatments: ['Stress management', 'Exercise', 'Relaxation techniques', 'Adequate sleep']
  },
  {
    name: 'Viral Infection',
    probability: 35,
    description: 'A common viral infection.',
    symptoms: ['Mild fever', 'Fatigue', 'Body aches'],
    treatments: ['Rest', 'Fluids', 'Over-the-counter pain relievers', 'Monitor symptoms']
  }
];

export async function analyzeSymptoms(symptoms: string): Promise<AIAnalysisResult> {
  try {
    // Convert to lowercase for matching
    const lowerSymptoms = symptoms.toLowerCase();
    
    // Find matching diseases
    let matchedDiseases: DiseasePrediction[] = [];
    
    // Check for keywords in symptoms
    for (const [keyword, diseases] of Object.entries(mockDiseaseDatabase)) {
      if (lowerSymptoms.includes(keyword)) {
        matchedDiseases = [...matchedDiseases, ...diseases];
      }
    }
    
    // If no matches, use default responses
    if (matchedDiseases.length === 0) {
      matchedDiseases = defaultResponses;
    }
    
    // Remove duplicates and sort by probability
    const uniqueDiseases = matchedDiseases.filter((disease, index, self) =>
      index === self.findIndex((d) => d.name === disease.name)
    ).sort((a, b) => b.probability - a.probability).slice(0, 3);
    
    // Determine urgency based on symptoms
    let urgency: 'low' | 'medium' | 'high' = 'low';
    if (lowerSymptoms.includes('severe') || lowerSymptoms.includes('high fever') || lowerSymptoms.includes('chest pain')) {
      urgency = 'high';
    } else if (lowerSymptoms.includes('fever') || lowerSymptoms.includes('pain')) {
      urgency = 'medium';
    }
    
    // Generate recommendations
    const recommendations = [
      'Rest and stay hydrated',
      'Monitor your symptoms',
      'Avoid self-medication',
      urgency === 'high' ? 'Seek immediate medical attention' : 'Consult a doctor if symptoms persist'
    ];
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return {
      diseases: uniqueDiseases,
      recommendations,
      urgency
    };
  } catch (error) {
    console.error('AI Analysis Error:', error);
    throw new Error('Failed to analyze symptoms');
  }
}

export async function getDiseaseDetails(diseaseName: string): Promise<any> {
  try {
    // Search in mock database
    for (const diseases of Object.values(mockDiseaseDatabase)) {
      const disease = diseases.find(d => d.name.toLowerCase() === diseaseName.toLowerCase());
      if (disease) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
          description: disease.description || 'No description available',
          symptoms: disease.symptoms || [],
          treatment: disease.treatments || [],
          causes: ['Varies by individual', 'Consult doctor for specific causes'],
          prevention: ['Maintain good hygiene', 'Regular health checkups', 'Healthy lifestyle'],
          whenToSeeDoctor: 'If symptoms worsen or persist for more than 3 days'
        };
      }
    }
    
    // Default response if not found
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      description: 'General medical condition requiring professional evaluation.',
      symptoms: ['Symptoms vary'],
      treatment: ['Consult a healthcare provider'],
      causes: ['Multiple possible causes'],
      prevention: ['Regular checkups', 'Healthy lifestyle'],
      whenToSeeDoctor: 'As soon as possible for proper diagnosis'
    };
  } catch (error) {
    console.error('Error fetching disease details:', error);
    return null;
  }
}