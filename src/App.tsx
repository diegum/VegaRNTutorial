import * as React from 'react';
import {View, StyleSheet} from 'react-native';

import {LandingScreen, VideoDetailScreen, VideoPlaybackScreen} from './screens';

import {
  DefaultTheme,
  NavigationContainer,
} from '@amazon-devices/react-navigation__native';
import {createStackNavigator} from '@amazon-devices/react-navigation__stack';

export const App = () => {
  const Stack = createStackNavigator();

  return (
    <NavigationContainer theme={AppTheme}>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="LandingScreen" component={LandingScreen} />
        <Stack.Screen name="VideoDetailScreen" component={VideoDetailScreen} />
        <Stack.Screen
          name="VideoPlaybackScreen"
          component={VideoPlaybackScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#232F3E',
  },
});

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#232F3E',
    text: 'white',
  },
};
