import { useEffect } from 'react';
import { View, Text, Image, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // 2.5 সেকেন্ড পর অটোমেটিক রোল সিলেকশন স্ক্রিনে যাবে
    const timer = setTimeout(() => {
      router.replace('/auth/role-selection');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // ওয়েবসাইট খোলার ফাংশন
  const openNeurootixWebsite = async () => {
    const url = 'https://www.neurootix.com';
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log(`Don't know how to open URI: ${url}`);
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <Image
          source={require('@/assets/images/icon.png')}
          style={styles.logo}
          resizeMode="contain"
          onError={() => {
            console.log('Logo image failed to load');
          }}
        />
      </View>

      {/* Footer with Clickable Link */}
      <TouchableOpacity 
        style={styles.footer} 
        onPress={openNeurootixWebsite}
        activeOpacity={0.7}
      >
        <Text style={styles.footerText}>Made by <Text style={styles.italic}>Neurootix</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // সাদা ব্যাকগ্রাউন্ড
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    marginBottom: 30,
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  footerText: {
    fontSize: 11,
    color: '#999999', // ধূসর কালার
    fontWeight: '400',
    letterSpacing: 0.3,
  },
  italic: {
    fontStyle: 'italic',
    fontWeight: '600',
    color: '#006D77', // টিল কালার (অপশনাল)
  },
});