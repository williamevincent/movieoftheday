import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ScreenOrientation from 'expo-screen-orientation';
import * as NavigationBar from 'expo-navigation-bar';
import { useMovie } from './contexts/MovieContext';
import { Linking } from 'react-native';

const About = () => {
  const navigation = useNavigation();
  const { movie, loading } = useMovie();

  useEffect(() => {
    const setupPortraitScreen = async () => {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
      await NavigationBar.setVisibilityAsync('hidden');
    };
    setupPortraitScreen();

    return () => {
      NavigationBar.setBehaviorAsync('inset-swipe');
      NavigationBar.setVisibilityAsync('visible');
    };
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
        <Text style={{ color: '#fff' }}>No movie available today</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Poster + Movie Info */}
      <View style={styles.topSection}>
        <Image
          source={{ uri: movie.image_link }}
          style={styles.poster}
          resizeMode="cover"
        />

        <View style={styles.movieInfo}>
          <Text style={styles.title}>{movie.movie_name}</Text>
          <Text style={styles.subtitle}>{movie.genre} • {movie.duration} • {movie.year}</Text>

          <View style={styles.badges}>
            <Text style={styles.badge}>{movie.the_appropriate_age}</Text>
            <TouchableOpacity onPress={() => Linking.openURL(movie.imdb_link)}>
    <Text style={[styles.badge, { backgroundColor: '#b3b34d' }]}>IMDb</Text>
  </TouchableOpacity>

  <TouchableOpacity onPress={() => Linking.openURL(movie.rt_link)}>
    <Text style={[styles.badge, { backgroundColor: '#e53935' }]}>RT</Text>
  </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.description}>{movie.plot}</Text>
        </View>
      </View>

      {/* Sidebar Info */}
      <View style={styles.sidebarBox}>
        <Text style={styles.sidebarText}><Text style={styles.bold}>Director</Text>{'\n'}{movie.director}</Text>
        <Text style={styles.sidebarText}><Text style={styles.bold}>Stars</Text>{'\n'}{movie.stars}</Text>
        <Text style={styles.sidebarText}><Text style={styles.bold}>Language</Text>{'\n'}{movie.language}</Text>
        <Text style={styles.sidebarText}><Text style={styles.bold}>Country</Text>{'\n'}{movie.country}</Text>
        <Text style={styles.sidebarText}><Text style={styles.bold}>Public Domain</Text>{'\n'}{movie.public_domain}</Text>
      </View>

      {/* Morpheus Buttons */}
      <Text style={styles.offerText}>Morpheus offers you{'\n'}two choices</Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('MovieOfTheDay')}>
          <Text style={styles.buttonText}>GO BACK</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.watchButton}
          onPress={() => navigation.navigate('VideoPlayerScreen', { movie_link: movie.movie_link })}
        >
          <Text style={styles.buttonText}>WATCH THE MOVIE</Text>
        </TouchableOpacity>
      </View>

      {/* Review Section */}
      <View style={styles.reviewBox}>
        <View style={styles.reviewerRow}>
          <Image
            source={{ uri: movie.reviewer_profile_photo }}
            style={styles.reviewerImage}
          />
          <View>
            <Text style={styles.reviewTitle}>{movie.review_title}</Text>
            <Text style={styles.editor}>{movie.reviewer_title} • {movie.reviewer_name}</Text>
          </View>
        </View>
        <Text style={styles.reviewText}>{movie.review}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: '#000', flex: 1 },
  content: { padding: 20, marginTop: 50 },
  topSection: { flexDirection: 'row', marginBottom: 20 },
  poster: { width: 140, height: 210, borderRadius: 12, marginRight: 15 },
  movieInfo: { flex: 1, justifyContent: 'flex-start' },
  title: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  subtitle: { color: '#ccc', fontSize: 14, marginVertical: 4 },
  badges: { flexDirection: 'row', gap: 8, marginVertical: 8 },
  badge: { backgroundColor: '#333', color: '#fff', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, fontWeight: 'bold' },
  sectionTitle: { color: '#fff', marginTop: 10, fontWeight: 'bold' },
  description: { color: '#aaa', fontSize: 13, marginTop: 4 },
  sidebarBox: { backgroundColor: '#111', borderRadius: 20, padding: 14, marginBottom: 20 },
  sidebarText: { color: '#aaa', marginBottom: 10, fontSize: 13 },
  bold: { color: '#fff', fontWeight: 'bold' },
  offerText: { color: '#fff', fontSize: 17, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  buttonRow: { flexDirection: 'row', gap: 12, marginBottom: 30 },
  backButton: { flex: 1, backgroundColor: '#1c3d5a', padding: 14, borderRadius: 10, alignItems: 'center' },
  watchButton: { flex: 1, backgroundColor: '#b1261e', padding: 14, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  reviewBox: { backgroundColor: '#111', borderRadius: 20, padding: 16, marginBottom: 100 },
  reviewerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  reviewerImage: { width: 40, height: 40, borderRadius: 20 },
  reviewTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  editor: { color: '#aaa', fontSize: 12 },
  reviewText: { color: '#ccc', fontSize: 14, marginTop: 6 },
});

export default About;
