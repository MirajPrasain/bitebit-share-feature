import React from 'react';
import { useEffect } from 'react';
import { Alert, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import {
  View, //View: This is the most fundamental UI component in React Native. You can think of it as a div in web development, 
  Text, //Text: Used to display text. Unlike web development where text can be placed directly inside a div
  ScrollView, //A generic scrolling container. Use this when you have content that might exceed the screen's dimensions
  StyleSheet, //. It's used to create optimized and performant styles for your components. Defining styles using StyleSheet.create()
  SafeAreaView, // A component designed to render content within the "safe area" boundaries of a device. This is particularly important for devices with notches,
  Image, //Image: Used to display images in React Native
} from 'react-native';

import PlatformInputSelector from '../components/PlatformInputSelector';
import { RootStackParamList } from '../navigation/types';
import { getTikTokRecipe } from '../utils/apiConfig';

import { NativeModules } from 'react-native';
const { SharedDataBridge } = NativeModules; //ios bridge to share data between the app and the share receiver activity. 

const RecipeScreen: React.FC = () => { //RecipeScreen is a functional component that returns a React Native View. 
// React.FC a TypeScript type that tells you that RecipeScreen is a React function component.
  const navigation = useNavigation<StackNavigationProp<RootStackParamList, 'RecipeScreen'>>();

  // Check for shared URLs from iOS extension
  useEffect(() => {
    if (Platform.OS === "ios") {
      // iOS bridge
      (async () => {
        try {
          if (SharedDataBridge && SharedDataBridge.getSharedUrl) {
            const url = await SharedDataBridge.getSharedUrl();
            if (url) {
              console.log("📥 Got shared URL from iOS extension:", url);
              const recipe = await getTikTokRecipe(url);
              navigation.navigate("RecipeProcess", { recipeData: recipe });
            }
          }
        } catch (err) {
          console.warn("iOS SharedData error:", err);
        }
      })();
    }
    // Note: Android sharing will be implemented later with a different approach
    // For now, users can manually paste TikTok URLs in the input field
  }, [navigation]);

  //State change handler for when recipe is extracted.  
  const handleRecipeExtracted = (recipeData: any) => {
    // Handle the extracted recipe data
    console.log('Recipe extracted:', recipeData);
    
    // Navigate to RecipeProcess screen with recipe data
    navigation.navigate('RecipeProcess', { recipeData });
  };

  //State change handler for when extraction starts. 
  const handleExtractionStart = () => {
    // Navigate to RecipeProcess screen with empty recipe data for now
    navigation.navigate('RecipeProcess', { recipeData: null });
  };
  
  //This is rendered only if isExtracting is false, i.e initially & after extraction is complete.  
  //This is the Initial Screen that the user sees when the app is opened.  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.emptyContainer}>
        {/* Header with cookie logo */}
        <View style={styles.headerContainer}>
          <Image source={require('../../assets/bitebitchef.png')} style={styles.headerEmoji} resizeMode="contain" />
          <View style={styles.thoughtBubble}>
            <Text style={styles.thoughtBubbleText}>What are we cooking today?</Text>
          </View>
        </View>

        {/* Empty State Card */}
        <View style={styles.card}>
          <Text style={styles.emptyTitle}>Share a TikTok recipe to get started!</Text>
          <Text style={styles.emptySubtitle}>
            Get instant nutrition info and cooking instructions for any TikTok recipe you find.
          </Text>
        </View>

        {/* Platform Input Selector That Renders TiktokInput Component */}
        <PlatformInputSelector 
          onRecipeExtracted={handleRecipeExtracted}
          onExtractionStart={handleExtractionStart}
         
        />
      </ScrollView>
    </SafeAreaView>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CDEAFE',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 32,
  },
  headerEmoji: {
    width: 100,
    height: 100,
    marginRight: 15,
    marginLeft: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 4,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 12,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    paddingVertical: 25,
    paddingHorizontal: 40,
    minHeight: 140,
    overflow: 'visible',
  },
  thoughtBubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 18,
    marginLeft: 15,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 4,
    position: 'relative',
  },
  thoughtBubbleText: {
    fontSize: 16,
    color: '#865439',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default RecipeScreen; 