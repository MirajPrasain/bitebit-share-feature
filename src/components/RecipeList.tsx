import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

type RecipeListRouteProp = RouteProp<RootStackParamList, 'RecipeList'>;
type RecipeListNavigationProp = StackNavigationProp<RootStackParamList, 'RecipeList'>;

const RecipeList: React.FC = () => {
  const navigation = useNavigation<RecipeListNavigationProp>();
  const route = useRoute<RecipeListRouteProp>();
  const { recipeData } = route.params;
  
  const renderRecipeSection = (title: string, content: any) => {
    if (!content) return null;
    
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.sectionContent}>
          {typeof content === 'string' ? (
            <Text style={styles.sectionText}>{content}</Text>
          ) : Array.isArray(content) ? (
            content.map((item, index) => (
              <Text key={index} style={styles.listItem}>• {item}</Text>
            ))
          ) : (
            <Text style={styles.sectionText}>{JSON.stringify(content, null, 2)}</Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Recipe Extracted!</Text>
          <Text style={styles.headerSubtitle}>Here's what we found for you</Text>
        </View>

        {/* Recipe Content */}
        <View style={styles.recipeCard}>
          {recipeData && (
            <>
              {renderRecipeSection('Title', recipeData.title)}
              {renderRecipeSection('Ingredients', recipeData.ingredients)}
              {renderRecipeSection('Instructions', recipeData.instructions)}
              {renderRecipeSection('Nutrition Info', recipeData.nutrition)}
              {renderRecipeSection('Cooking Time', recipeData.cookingTime)}
              {renderRecipeSection('Servings', recipeData.servings)}
              {renderRecipeSection('Additional Info', recipeData.additionalInfo)}
              
              {/* Fallback for raw data */}
              {!recipeData.title && !recipeData.ingredients && (
                <View style={styles.rawDataSection}>
                  <Text style={styles.sectionTitle}>Raw Recipe Data</Text>
                  <Text style={styles.rawDataText}>
                    {JSON.stringify(recipeData, null, 2)}
                  </Text>
                </View>
              )}
            </>
          )}
        </View>

        {/* Back to Home Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('RecipeScreen')}>
          <Text style={styles.backButtonText}>Extract Another Recipe</Text>
        </TouchableOpacity>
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
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  recipeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#865439',
    marginBottom: 12,
  },
  sectionContent: {
    marginLeft: 8,
  },
  sectionText: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  listItem: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
    marginBottom: 4,
  },
  rawDataSection: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
  },
  rawDataText: {
    fontSize: 12,
    color: '#666666',
    fontFamily: 'monospace',
  },
  backButton: {
    backgroundColor: '#865439',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default RecipeList;
