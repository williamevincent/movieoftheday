import React, { useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Animated } from 'react-native';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DisclaimerScreen = () => {
  const navigation = useNavigation();

  const handleDonePress = () => {
  Animated.parallel([
    Animated.timing(opacity, {
      toValue: 0,
      duration: 1200, 
      useNativeDriver: true,
    }),
    Animated.timing(translateY, {
      toValue: -300, 
      duration: 1200,
      useNativeDriver: true,
    }),
    Animated.timing(scale, {
      toValue: 0.95, 
      duration: 1200,
      useNativeDriver: true,
    }),
  ]).start(() => {
    navigation.navigate('MovieOfTheDay');
 
  });
};

  const opacity = React.useRef(new Animated.Value(0)).current;
const translateY = React.useRef(new Animated.Value(300)).current;
const scale = React.useRef(new Animated.Value(0.9)).current;

useEffect(() => {
  Animated.parallel([
    Animated.timing(opacity, {
      toValue: 1,
      duration: 1600,
      useNativeDriver: true,
    }),
    Animated.timing(translateY, {
      toValue: 0,
      duration: 1600,
      useNativeDriver: true,
    }),
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      bounciness: 15,
      speed: 1,
    }),
  ]).start();
}, []);


  return (
    <View style={styles.container}>
      <Animated.View
  style={[
    styles.contentBox,
    {
      opacity,
      transform: [{ translateY }, { scale }],
    },
  ]}
>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Everything You Need{'\n'}to Know is Here</Text>
          <View style={styles.underline} />

           <Text style={styles.paragraph}>
        Welcome to our app. This page exists to explain our mission, purpose, and how we do things. 
        We want to be clear and transparent about why we exist, what our goals are, and how everything works behind the scenes.
      </Text>

      <Text style={styles.sectionTitle}>About</Text>
      <Text style={styles.paragraph}>
        Everything started when Will had an idea: create a platform where people could watch movies. Simple, right? 
        But there was a problem, this idea had already been done, from traditional cinemas to modern streaming platforms.{"\n\n"}
        Will didn’t have the money to open a cinema or start a big service. So he looked at it differently. 
        What if there was a free movie app built entirely on public domain films? That way, everything would stay legal, accessible, and unique.{"\n\n"}
        Driven by a dream of opening a cinema one day, Will merged his passion for movies with the accessibility of public domain content. 
        The result? An app that features one hand-picked movie per day, completely free. No subscription. No clutter. Just one great film, 
        chosen to save you the time and stress of scrolling endlessly for something to watch.{"\n\n"}
        This is how the app was born.
      </Text>

      <Text style={styles.sectionTitle}>Features</Text>
      <Text style={styles.list}>
        • Free Forever: No membership required. Ever.{"\n"}
        • Ad-Supported: We only show a single ad before the movie starts. Once it's done, your viewing experience is completely uninterrupted.{"\n"}
        • One Movie a Day: A new movie becomes available every 24 hours.{"\n"}
        • Handpicked Films: Each movie is carefully selected by our team.{"\n"}
        • Detailed Info: Director, Cast, Genre, Duration, Country, Year of Release, Public Domain Date.{"\n"}
        • Simple Navigation:{"\n"}
            ◦ Main Screen: Countdown to the next movie, a "Watch" button, an "About" button and a link to this Disclaimer page.{"\n"}
            ◦ About Page: Watch the current movie or go back to the main screen. This page also includes a review about the movie, written by our editors.
      </Text>

      <Text style={styles.sectionTitle}>Movies</Text>
      <Text style={styles.paragraph}>
        We only show movies in the public domain.{"\n\n"}
        What is Public Domain?{"\n\n"}
        According to Oxford Languages, it’s:{"\n"}
        "The state of belonging or being available to the public as a whole, especially through not being subject to copyright or other legal restrictions."{"\n\n"}
        Or as Wikipedia puts it:{"\n\n"}
        “The public domain (PD) consists of all the creative work to which no exclusive intellectual property rights apply.”{"\n\n"}
        For us, that means films that are free from copyright restrictions.
      </Text>

      <Text style={styles.paragraph}>
        Our process:{"\n\n"}
        1. Our team researches and verifies whether a movie is truly public domain.{"\n"}
        2. If it qualifies, we watch it first to make sure it’s worth sharing.{"\n"}
        3. Only then do we include it in the app.{"\n\n"}
        If there is any doubt about the copyright status, we do not use it.
      </Text>

      <Text style={styles.paragraph}>
        Sources we use:{"\n"}
        • PublicDomainMovie.net{"\n"}
        • Archive.org{"\n"}
        • Open Culture
      </Text>

      <Text style={styles.sectionTitle}>DMCA Policy</Text>
      <Text style={styles.paragraph}>
        We take copyright and legal compliance seriously. If you believe any content on our app violates copyright law, 
        please contact us immediately and we will investigate the issue. 
        We are committed to upholding the principles of the Digital Millennium Copyright Act (DMCA).
      </Text>

      <Text style={styles.sectionTitle}>User Guidelines</Text>
      <Text style={styles.paragraph}>
        This application provides access to public domain films for educational and entertainment purposes. 
        While the films themselves are not owned by us and may be freely used, 
        the app’s design, structure, and any original features or added content 
        (e.g., curated collections, recommendations, written descriptions, reviews) are protected. 
        Please do not copy, distribute, or repurpose these elements without permission.{"\n\n"}
        We do not own any of the movies featured in the app. They are believed to be in the public domain and 
        are provided for free educational and entertainment purposes. 
        We do not claim any ownership over these films, nor do we profit directly from the films themselves.{"\n\n"}
        If at any point you find that one of the movies is incorrectly identified as public domain, or if you are the rightful owner of any content displayed and would like it removed, please contact us. We will take prompt action to review and, if necessary, remove the content.
      </Text>

      <Text style={styles.sectionTitle}>Disclaimer of Liability</Text>
      <Text style={styles.paragraph}>
        While we do our best to ensure that all information and content provided through the application is accurate and legally permissible, we cannot guarantee the absolute accuracy or legality of any third-party resources or links provided. Use of the app and its content is at your own discretion and risk.{"\n\n"}
        We are not liable for any loss or damages resulting from the use of the application or its content.
      </Text>

      <Text style={styles.sectionTitle}>Privacy</Text>
      <Text style={styles.paragraph}>
        We do not collect any personal information from users beyond anonymous analytics and ad data provided by third-party services such as Google AdMob or Firebase. These services may collect usage statistics to help us improve the app experience and serve relevant ads.{"\n\n"}
        No user registration or login is required. You can enjoy the app without providing any personal information.
      </Text>

      <Text style={styles.sectionTitle}>Updates and Modifications</Text>
      <Text style={styles.paragraph}>
        We reserve the right to update this Disclaimer or any part of the app at any time. Changes will be reflected in the updated version of the app and/or on our social media accounts. By continuing to use the app, you agree to any modifications made to these policies.
      </Text>

      <Text style={styles.sectionTitle}>Ad Policy</Text>
      <Text style={styles.paragraph}>
        We display a single ad before the movie starts, powered by Google AdMob (a service by Google Ads). These ads help cover hosting and development costs. We do not show mid-roll or interruptive ads during the movie. 
      </Text>

      <Text style={styles.sectionTitle}>License Notice</Text>
      <Text style={styles.paragraph}>
        All films provided through this app are believed to be in the public domain in the United States. Public domain status may vary by country. If you are located outside the U.S., please ensure that viewing these films is lawful under your local laws.
      </Text>

      <Text style={styles.sectionTitle}>Credits</Text>
      <Text style={styles.paragraph}>
        Special thanks to Archive.org, Open Culture and PublicDomainMovie.net for making timeless films accessible. And to the original filmmakers whose work is now part of the public domain, keeping film history alive.
      </Text>

      <Text style={styles.sectionTitle}>Contact Us</Text>
      <Text style={styles.paragraph}>
        If you have any questions, concerns, or copyright issues to report, you can reach us at:{"\n\n"}
Email: evincentwilliam@gmail.com
      </Text>

      <Text style={styles.paragraph}>
        We’re always open to feedback, and we want to ensure this app continues to grow legally, ethically, and respectfully.
      </Text>

      <Text style={styles.disclaimer}>
        This app is offered “as is,” without warranties of any kind, express or implied.
      </Text>
        </ScrollView>

        <View style={styles.fadeContainer}>
          <LinearGradient
            colors={['transparent', '#111']}
            style={styles.fade}
          />
        </View>

        <View style={styles.doneWrapper}>
          <TouchableOpacity style={styles.doneButton} onPress={handleDonePress}>
            <Text style={styles.doneText}>DONE</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

export default DisclaimerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  contentBox: {
    backgroundColor: '#111',
    width: '91%',
    flex: 1,
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    padding: 25,
    marginTop: 70,
    marginBottom: 100,
    paddingBottom: 0,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 30,
  },
  underline: {
    height: 2,
    backgroundColor: '#ccc',
    width: 90,
    marginBottom: 20,
  },
  paragraph: {
    color: '#fff',
    fontSize: 15,
    marginBottom: 16,
    lineHeight: 22,
  },
  bold: {
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    marginTop: 10,
  },
  doneWrapper: {
    borderTopWidth: 2,
    borderTopColor: '#ccc',
    paddingTop: 14,
    paddingBottom: 24,
    alignItems: 'center',
    backgroundColor: '#111',
  },
  doneButton: {
    backgroundColor: '#b22222',
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 10,
  },
  doneText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    textTransform: 'uppercase',
  },
  fadeContainer: {
    position: 'absolute',
    bottom: 88,
    left: 24,
    right: 24,
    height: 50,
    zIndex: 10,
  },
  fade: {
    flex: 1,
  },
  disclaimer: {
    color: '#707070',
    bottom:10,
    fontSize: 10,
  },
  list: {
    color: '#fff',
  },
});
