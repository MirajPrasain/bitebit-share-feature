import React from 'react';
import { View } from 'react-native';
import TikTokInput from './TikTokInput';

interface PlatformInputSelectorProps {
  onRecipeExtracted?: (recipeData: any) => void;
  onExtractionStart?: () => void;
}

const PlatformInputSelector: React.FC<PlatformInputSelectorProps> = ({ onRecipeExtracted, onExtractionStart }) => {
  return (
    <View style={{ marginBottom: 16 }}>
      <TikTokInput 
        onRecipeExtracted={onRecipeExtracted}  //this is the prop that refers to handleRecipeExtracted function in RecipeScreen.tsx
        onExtractionStart={onExtractionStart}  //this is the prop that refers to handleExtractionStart function in RecipeScreen.tsx
      />
    </View>
  );
};

export default PlatformInputSelector; 