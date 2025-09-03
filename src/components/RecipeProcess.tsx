import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  Animated,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

type RecipeProcessRouteProp = RouteProp<RootStackParamList, 'RecipeProcess'>;
type RecipeProcessNavigationProp = StackNavigationProp<RootStackParamList, 'RecipeProcess'>;

const RecipeProcess: React.FC = () => {
  const navigation = useNavigation<RecipeProcessNavigationProp>();
  const route = useRoute<RecipeProcessRouteProp>();
  const { recipeData } = route.params;
  
  // Animation values for thought bubbles
  const bubble1Opacity = useRef(new Animated.Value(0)).current;
  const bubble2Opacity = useRef(new Animated.Value(0)).current;
  const bubble3Opacity = useRef(new Animated.Value(0)).current;
  const bubble1Scale = useRef(new Animated.Value(0.8)).current;
  const bubble2Scale = useRef(new Animated.Value(0.8)).current;
  const bubble3Scale = useRef(new Animated.Value(0.8)).current;
  
  // Animation value for cookie floating
  const cookieFloat = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate thought bubbles in sequence
    const animateBubbles = () => {
      // First bubble
      Animated.parallel([
        Animated.timing(bubble1Opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(bubble1Scale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start();

      // Second bubble (delayed)
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(bubble2Opacity, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(bubble2Scale, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]).start();
      }, 600);

      // Third bubble (delayed)
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(bubble3Opacity, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(bubble3Scale, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]).start();
      }, 1200);
    };

    // Floating animation for cookie
    const floatingAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(cookieFloat, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(cookieFloat, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );

    floatingAnimation.start();
    animateBubbles();

    // Set up repeating animation
    const interval = setInterval(() => {
      // Reset animations
      bubble1Opacity.setValue(0);
      bubble2Opacity.setValue(0);
      bubble3Opacity.setValue(0);
      bubble1Scale.setValue(0.8);
      bubble2Scale.setValue(0.8);
      bubble3Scale.setValue(0.8);
      
      // Restart animations
      animateBubbles();
    }, 3000);

    // Simulate completion after some time (you can adjust this or trigger it based on actual API response)
    const completionTimeout = setTimeout(() => {
      navigation.navigate('RecipeList', { recipeData });
    }, 3000); // Show for 3 seconds then complete

    return () => {
      clearInterval(interval);
      clearTimeout(completionTimeout);
      floatingAnimation.stop();
    };
  }, [navigation, recipeData]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Cookie Process Image */}
        <Animated.View style={{ transform: [{ translateY: cookieFloat.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -10], // Adjust as needed for floating effect
        })}] }}>
          <Image 
            source={require('../../assets/bitebitprocess.png')} 
            style={styles.processImage} 
            resizeMode="contain"
          />
        </Animated.View>
        
        {/* Thought Bubbles */}
        <View style={styles.thoughtBubblesContainer}>
          <Animated.View 
            style={[
              styles.thoughtBubble,
              {
                opacity: bubble1Opacity,
                transform: [
                  { scale: bubble1Scale }
                ],
              }
            ]}
          >
            <Text style={styles.thoughtBubbleText}>I'm watching video</Text>
          </Animated.View>
          
          <Animated.View 
            style={[
              styles.thoughtBubble,
              {
                opacity: bubble2Opacity,
                transform: [
                  { scale: bubble2Scale }
                ],
              }
            ]}
          >
            <Text style={styles.thoughtBubbleText}>Analyzing Ingredients</Text>
          </Animated.View>
          
          <Animated.View 
            style={[
              styles.thoughtBubble,
              styles.lastThoughtBubble,
              {
                opacity: bubble3Opacity,
                transform: [
                  { scale: bubble3Scale }
                ],
              }
            ]}
          >
            <Text style={styles.thoughtBubbleText}>Extracting recipe</Text>
          </Animated.View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CDEAFE',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  processImage: {
    width: 150,
    height: 150,
    marginBottom: 40,
  },
  thoughtBubblesContainer: {
    alignItems: 'center',
  },
  thoughtBubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 15,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 4,
    maxWidth: 250,
  },
  lastThoughtBubble: {
    marginBottom: 0,
  },
  thoughtBubbleText: {
    fontSize: 16,
    color: '#865439',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default RecipeProcess; 