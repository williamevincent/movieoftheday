import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import * as ScreenOrientation from 'expo-screen-orientation';
import * as NavigationBar from 'expo-navigation-bar';
import { useMovie } from './contexts/MovieContext';

const MovieOfTheDay = () => {
  const navigation = useNavigation();
  const { movie, loading } = useMovie();

  const getSecondsUntilNextMidnight = () => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setHours(24, 0, 0, 0);
    return Math.floor((tomorrow.getTime() - now.getTime()) / 1000);
  };

  const [timeLeft, setTimeLeft] = useState(getSecondsUntilNextMidnight());


  useEffect(() => {
    const setupPortraitScreen = async () => {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
      await NavigationBar.setVisibilityAsync('hidden');
    };


    setupPortraitScreen();

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          return getSecondsUntilNextMidnight();
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
      NavigationBar.setVisibilityAsync('visible');
    };
  }, []);

  const formatTime = seconds => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${h}h ${m}m ${s}s`;
  };

  const handleWatchPress = async () => {
  if (!movie) return;

  const hasSeenNotice = await AsyncStorage.getItem('hasSeenNotice');
  console.log('hasSeenNotice:', hasSeenNotice);

  if (hasSeenNotice === 'true') {
    navigation.navigate('VideoPlayerScreen', { movie_link: movie.movie_link });
  } else {
    navigation.navigate('FirstTimeNotice', { movie_link: movie.movie_link });
  }
};

  const handleAboutPress = () => {
    navigation.navigate('About');
  };

  const handleDisclaimerPress = () => {
    navigation.navigate('Disclaimer');
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.container}>
        <Text style={{ color: '#fff' }}>No movie available today</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.timerLabel}>Next Movie starts in</Text>
      <Text style={styles.timer}>{formatTime(timeLeft)}</Text>

      <Image
        source={{ uri: movie.image_link }}
        style={styles.poster}
        resizeMode="cover"
      />

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.watchButton} onPress={handleWatchPress}>
          <Text style={styles.watchText}>▶ WATCH</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.aboutButton} onPress={handleAboutPress}>
          <Text style={styles.aboutText}>ABOUT</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleDisclaimerPress}
        style={styles.disclaimerContainer}
      >
        <Text style={styles.disclaimerText}>DISCLAIMER</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    paddingTop: 80,
  },
  timerLabel: {
    color: '#ccc',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  timer: {
    color: '#ff4444',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  poster: {
    width: 270,
    height: 400,
    borderRadius: 20,
    marginBottom: 50,
  },
  buttonsContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  watchButton: {
    backgroundColor: '#000',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 12,
    marginTop: 10,
  },
  watchText: {
    fontWeight: 'bold',
    fontSize: 28,
    color: "#fff",
  },
  aboutButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  aboutText: {
    fontWeight: 'bold',
    fontSize: 25,
  },
  disclaimerContainer: {
    position: 'absolute',
    right: -43,
    top: '50%',
    transform: [{ rotate: '-90deg' }],
    backgroundColor: "#fff",
    paddingVertical: 10,
  },
  disclaimerText: {
    color: '#000',
    fontWeight: 'bold',
    letterSpacing: 1,
    fontSize: 11,
    bottom: 3,
    paddingHorizontal: 12,
  },
});

export default MovieOfTheDay;
