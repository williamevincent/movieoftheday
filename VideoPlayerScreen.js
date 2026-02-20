import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  TouchableWithoutFeedback,
  Image,
  AppState,
  ActivityIndicator,
} from 'react-native';
import { Video } from 'expo-av';
import { Ionicons, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import * as ScreenOrientation from 'expo-screen-orientation';
import { StatusBar } from 'expo-status-bar';
import * as NavigationBar from 'expo-navigation-bar';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import { useVideoContext } from './VideoContext.js';
import { Dimensions } from 'react-native';
import { useMovie } from './contexts/MovieContext.js';

const VideoPlayerScreen = () => {
  const video = useRef(null);
  const appState = useRef(AppState.currentState);
  const [status, setStatus] = useState({});
  const [showControls, setShowControls] = useState(true);
  const [volume, setVolume] = useState(1.0);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const hideTimeout = useRef(null);
  const volumeHideTimeout = useRef(null);
  const navigation = useNavigation();
  const { getPositionForVideo, setPositionForVideo } = useVideoContext();
  const screenWidth = Dimensions.get('window').width;
  const videoHeight = (screenWidth * 9) / 16;
  const { movie } = useMovie();
  const videoUri = movie?.movie_link || '';
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(false);
  const [showSubtitleMenu, setShowSubtitleMenu] = useState(false);

   const [videoReady, setVideoReady] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const enableImmersive = async () => {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
        await NavigationBar.setVisibilityAsync('hidden');
      };
      enableImmersive();
      return () => {
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
        NavigationBar.setVisibilityAsync('visible');
      };
    }, [])
  );

  useEffect(() => {
    if (showSubtitleMenu) {
      const timer = setTimeout(() => setShowSubtitleMenu(false), 800);
      return () => clearTimeout(timer);
    }
  }, [showSubtitleMenu]);

  useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      if (appState.current.match(/active/) && nextAppState.match(/inactive|background/)) {
        video.current?.pauseAsync();
      }
      appState.current = nextAppState;
    };
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => {
      subscription.remove();
      video.current?.pauseAsync();
    };
  }, []);

  const toggleControls = () => {
    setShowControls((prev) => {
      const newState = !prev;
      if (newState && status.isPlaying) {
        if (hideTimeout.current) clearTimeout(hideTimeout.current);
        hideTimeout.current = setTimeout(() => setShowControls(false), 2000);
      }
      return newState;
    });
  };

  const togglePlayback = () => {
    if (status.isPlaying) {
      video.current.pauseAsync();
    } else {
      video.current.playAsync();
    }
    setShowControls(true);
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    hideTimeout.current = setTimeout(() => setShowControls(false), 2000);
  };

  const seek = async (direction) => {
    if (!status.positionMillis || !status.durationMillis) return;
    const seekAmount = 10000;
    let newPosition =
      direction === 'forward'
        ? Math.min(status.positionMillis + seekAmount, status.durationMillis)
        : Math.max(status.positionMillis - seekAmount, 0);
    await video.current.setPositionAsync(newPosition);
  };

  const formatTime = (millis) => {
    if (!millis || typeof millis !== 'number') return '00:00';
    const totalSeconds = Math.floor(millis / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const paddedMinutes = String(minutes).padStart(2, '0');
    const paddedSeconds = String(seconds).padStart(2, '0');
    return hours > 0
      ? `${hours}:${paddedMinutes}:${paddedSeconds}`
      : `${paddedMinutes}:${paddedSeconds}`;
  };

  const toggleVolumeSlider = () => {
    setShowVolumeSlider(true);
    if (volumeHideTimeout.current) clearTimeout(volumeHideTimeout.current);
    volumeHideTimeout.current = setTimeout(() => setShowVolumeSlider(false), 3000);
  };

  const onVolumeChange = async (val) => {
    setVolume(val);
    await video.current?.setVolumeAsync(val);
    if (volumeHideTimeout.current) clearTimeout(volumeHideTimeout.current);
    volumeHideTimeout.current = setTimeout(() => setShowVolumeSlider(false), 3000);
  };

  const goBack = async () => {
    const status = await video.current?.getStatusAsync();
    if (status?.positionMillis != null) {
      setPositionForVideo(videoUri, status.positionMillis);
    }
    await video.current?.pauseAsync();
    navigation.reset({
      index: 0,
      routes: [{ name: 'MovieOfTheDay' }],
    });
  };

  return (
    <>
      <StatusBar hidden />
      <View style={styles.container}>
        <TouchableWithoutFeedback onPress={toggleControls}>
          <Video
            ref={video}
            style={{ width: screenWidth, height: videoHeight }}
            source={videoUri ? { uri: videoUri } : null}
            resizeMode="contain"
            shouldPlay={true}
            useNativeControls={false}
            isLooping={false}
            progressUpdateIntervalMillis={250}
            onLoad={async () => {
  const initialStatus = await video.current.getStatusAsync();
  const resumePosition = getPositionForVideo(videoUri);

  if (resumePosition > 0) {
    await video.current.setPositionAsync(resumePosition);
  }

  setStatus(initialStatus);
  setVolume(initialStatus.volume ?? 1.0);

  await video.current.playAsync();


  setVideoReady(true);
}}

            onPlaybackStatusUpdate={(s) => {
              setStatus(s);
              if (s.isPlaying && showControls) {
                if (hideTimeout.current) clearTimeout(hideTimeout.current);
                hideTimeout.current = setTimeout(() => setShowControls(false), 2000);
              }
            }}
          />
        </TouchableWithoutFeedback>

        {showControls && (
          <>
            <View style={styles.topBar}>
              <TouchableOpacity onPress={goBack}>
                <Image
                  source={require('./assets/icons/go-back.png')}
                  style={{ left: 2, width: 35, height: 35, tintColor: '#266899' }}
                />
              </TouchableOpacity>
              <Text style={styles.title}>{movie?.movie_name || 'Movie'}</Text>
            </View>

            {!videoReady ? (
  <ActivityIndicator size={80} color="#266899" style={styles.centerPlay} />
) : (
  <TouchableOpacity style={styles.centerPlay} onPress={togglePlayback}>
    <Ionicons
      name={status.isPlaying ? 'pause' : 'play'}
      size={100}
      color="#266899"
    />
  </TouchableOpacity>
)}

            {status.durationMillis > 0 && (
              <Slider
                style={styles.progressSlider}
                minimumValue={0}
                maximumValue={status.durationMillis}
                value={status.positionMillis}
                minimumTrackTintColor="#2d8acb"
                maximumTrackTintColor="#222"
                thumbTintColor="#2d8acb"
                onSlidingStart={() => video.current?.pauseAsync()}
                onSlidingComplete={(value) => {
                  video.current?.setPositionAsync(value);
                  video.current?.playAsync();
                }}
              />
            )}

            <View style={styles.bottomBar}>
              <View style={styles.leftControls}>
                <TouchableOpacity onPress={togglePlayback}>
                  <Image
                    source={
                      status.isPlaying
                        ? require('./assets/icons/pause.png')
                        : require('./assets/icons/play.png')
                    }
                    style={{ width: 22, height: 22, tintColor: '#fff' }}
                  />
                </TouchableOpacity>

                <TouchableOpacity onPress={toggleVolumeSlider}>
                  <FontAwesome
                    name={volume === 0 ? 'volume-off' : 'volume-up'}
                    size={20}
                    color="#fff"
                    style={styles.icon}
                  />
                </TouchableOpacity>

                <Text style={styles.timestamp}>
                  {status.positionMillis ? formatTime(status.positionMillis) : '0:00:00'}/
                  {status.durationMillis ? formatTime(status.durationMillis) : '0:00:00'}
                </Text>
              </View>

              <View style={styles.rightControls}>
                <TouchableOpacity onPress={() => seek('backward')}>
                  <Image source={require('./assets/icons/rewind.png')} style={styles.iconImage} />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => seek('forward')}>
                  <Image source={require('./assets/icons/forward.png')} style={styles.iconImage} />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setShowSubtitleMenu(prev => !prev)}>
                  <MaterialIcons
                    name="closed-caption"
                    size={22}
                    color={showSubtitleMenu ? "#2d8acb" : "#fff"}
                    style={styles.icon}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}

        {showVolumeSlider && (
          <View style={styles.volumeSliderContainer}>
            <Slider
              style={{ width: 150, height: 40 }}
              minimumValue={0}
              maximumValue={1}
              value={volume}
              onValueChange={onVolumeChange}
              minimumTrackTintColor="#2d8acb"
              maximumTrackTintColor="#fff"
              thumbTintColor="#2d8acb"
              step={0.01}
            />
            <Text style={styles.volumePercentText}>{Math.round(volume * 100)}%</Text>
          </View>
        )}

        {showSubtitleMenu && (
          <View style={styles.subtitleMenu}>
            <Text style={styles.subtitleOption}>Subtitles are not available for this video.</Text>
          </View>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  video: { flex: 1, width: '100%', height: '100%' },
  topBar: {
    position: 'absolute', top: 0, left: 0, right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)', padding: 12, flexDirection: 'row', alignItems: 'center',
  },
  title: {
    color: '#fff', fontSize: 20, fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif', marginLeft: 10,
  },
  bottomBar: {
    position: 'absolute', bottom: 0, width: '100%',
    backgroundColor: 'rgba(0,0,0,0.9)', padding: 10,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  leftControls: { flexDirection: 'row', alignItems: 'center', left: 10, bottom: 3 },
  rightControls: { flexDirection: 'row', alignItems: 'center', bottom: 3 },
  icon: { marginHorizontal: 10 },
  timestamp: {
    color: '#fff', fontSize: 14, fontVariant: ['tabular-nums'],
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace', marginLeft: 10,
  },
  progressSlider: {
    width: '100%',
    height: 4,
    position: 'absolute',
    bottom: 49,
    left: 0,
  },
  centerPlay: { position: 'absolute', top: '40%', left: '45%', zIndex: 10 },
  volumeSliderContainer: {
    position: 'absolute', bottom: 60, right: 20,
    backgroundColor: 'rgba(0,0,0,0.7)', padding: 10, borderRadius: 8,
    flexDirection: 'row', alignItems: 'center', zIndex: 20,
  },
  volumePercentText: { color: '#fff', marginLeft: 8, fontWeight: 'bold' },
  iconImage: { width: 30, height: 30, tintColor: '#fff', marginHorizontal: 4, right: 5 },
  subtitleMenu: {
    position: 'absolute', bottom: 100, right: 20,
    backgroundColor: 'rgba(0,0,0,0.8)', padding: 10, borderRadius: 8,
  },
  subtitleOption: { color: '#fff', paddingVertical: 5, fontSize: 16 },
  iconContainer: {
  justifyContent: 'center',
  alignItems: 'center',
  width: 60,
  height: 60,
},
});

export default VideoPlayerScreen;