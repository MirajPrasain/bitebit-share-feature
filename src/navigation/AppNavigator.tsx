import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';

import RecipeScreen from '../screens/RecipeScreen';
import RecipeProcess from '../components/RecipeProcess';
import RecipeList from '../components/RecipeList';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="RecipeScreen"
        screenOptions={{
          headerShown: false,
          cardStyleInterpolator: ({ current, layouts }) => {
            return {
              cardStyle: {
                transform: [
                  {
                    translateX: current.progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [layouts.screen.width, 0],
                    }),
                  },
                ],
              },
            };
          },
        }}
      >
        <Stack.Screen name="RecipeScreen" component={RecipeScreen} />
        <Stack.Screen name="RecipeProcess" component={RecipeProcess} />
        <Stack.Screen name="RecipeList" component={RecipeList} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
