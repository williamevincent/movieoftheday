import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  TouchableWithoutFeedback,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const FirstTimeNotice = () => {
  const navigation = useNavigation();
  const [isChecked, setIsChecked] = useState(false);

  const handleContinue = async () => {
    if (!isChecked) return;
    await AsyncStorage.setItem('hasSeenNotice', 'true');
    navigation.replace('VideoPlayerScreen');
  };

  const handleOutsidePress = () => {
    navigation.goBack();
  };

  return (
    <TouchableWithoutFeedback onPress={handleOutsidePress}>
      <View style={styles.transparentOverlay}>
        <TouchableWithoutFeedback onPress={() => {}}>
          <View style={styles.contentContainer}>
            <Text style={styles.message}>
              Wassup? You good? It's so nice to see you here. Look, all we want
              to say is that we use ads in order to maintain income. Don't
              worry, we only put one ad and it's just before the movie starts.
              So ads will not disturb your movie watching experience. But
              you'll have to watch one to let the movie start. Happy watchings,
              we love you!
            </Text>

            <Pressable
              style={styles.checkboxContainer}
              onPress={() => setIsChecked(!isChecked)}
            >
              <View
                style={[styles.checkbox, isChecked && styles.checkboxChecked]}
              >
                {isChecked && <View style={styles.checkboxTick} />}
              </View>
              <Text style={styles.checkboxLabel}>Alright, let's do this.</Text>
            </Pressable>

            <TouchableOpacity
              style={[
                styles.button,
                { backgroundColor: isChecked ? '#00D6DC' : '#2C4645' },
              ]}
              onPress={handleContinue}
              disabled={!isChecked}
            >
              <Text style={styles.buttonText}>DONE</Text>
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  transparentOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    backgroundColor: 'rgba(0,0,0,1.88)',
    borderRadius: 16,
    padding: 24,
    width: '90%',
  },
  message: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#00D6DC',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#00D6DC',
  },
  checkboxTick: {
    width: 10,
    height: 16,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: '#fff',
    transform: [{ rotate: '45deg' }],
  },
  checkboxLabel: {
    color: '#fff',
    fontSize: 18,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 22,
    color: '#000',
  },
});

export default FirstTimeNotice;
