import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Video } from 'expo-av';
import { useNavigation } from '@react-navigation/native';

export default function SplashScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    
    const timer = setTimeout(() => {
      navigation.replace('MovieOfTheDay'); 
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Video
        source={require('./assets/splash.mp4')}
        style={styles.video}
        resizeMode="contain"
        shouldPlay
        isLooping={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    justifyContent: 'center',  // vertical center
    alignItems: 'center',      // horizontal center
    backgroundColor: '#000',   // optional, black background
  },
  video: {
    width: '80%',
    height: '40%',
  },
});
