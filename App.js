import React, { useEffect, useRef } from 'react';
import { BackHandler, ToastAndroid, Platform, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as ScreenOrientation from 'expo-screen-orientation';

import MovieOfTheDay from './MovieOfTheDay';
import DisclaimerScreen from './DisclaimerScreen';
import About from './About';
import VideoPlayerScreen from './VideoPlayerScreen';
import SplashScreen from './SplashScreen';

import { VideoProvider } from './VideoContext';
import { MovieProvider } from './contexts/MovieContext'; 
import FirstTimeNotice from './FirstTimeNotice'; 

const Stack = createNativeStackNavigator();

export default function App() {
  const backPressCount = useRef(0);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);

    if (Platform.OS === 'android') {
      const onBackPress = () => {
        if (backPressCount.current === 0) {
          backPressCount.current += 1;
          ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);

          setTimeout(() => {
            backPressCount.current = 0;
          }, 2000);

          return true;
        } else if (backPressCount.current === 1) {
          BackHandler.exitApp();
          return true;
        }
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
return () => subscription.remove();

    }
  }, []);

  return (
    <VideoProvider>
      <MovieProvider>
        <NavigationContainer>
          <StatusBar barStyle="light-content" backgroundColor="black" />
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              animationEnabled: false,
              cardStyle: { backgroundColor: 'black' },
            }}
          >
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="MovieOfTheDay" component={MovieOfTheDay} />
            <Stack.Screen name="Disclaimer" component={DisclaimerScreen} />
            <Stack.Screen name="About" component={About} />
            <Stack.Screen name="VideoPlayerScreen" component={VideoPlayerScreen} />
            <Stack.Screen
  name="FirstTimeNotice"
  component={FirstTimeNotice}
  options={{
    presentation: 'transparentModal',
    cardStyle: { backgroundColor: 'transparent' },
    headerShown: false,
  }}
/>
          </Stack.Navigator>
        </NavigationContainer>
      </MovieProvider>
    </VideoProvider>
  );
}
