import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useColorScheme } from 'react-native';
import { CreatePlanScreen } from './src/screens/CreatePlanScreen';
import { PlanScreen } from './src/screens/PlanScreen';
import { usePlanStore } from './src/store/usePlanStore';
import { useThemeStore } from './src/store/useThemeStore';
import { ThemeToggle } from './src/components/ThemeToggle';

export type RootStackParamList = {
  CreatePlan: undefined;
  Plan: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

// Custom theme colors
const CustomLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#007AFF',
    background: '#f5f5f5',
    card: '#ffffff',
    text: '#333333',
    border: '#dddddd',
    notification: '#ff3b30',
  },
};

const CustomDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#0A84FF',
    background: '#000000',
    card: '#1c1c1e',
    text: '#ffffff',
    border: '#38383a',
    notification: '#ff453a',
  },
};

export default function App() {
  const systemColorScheme = useColorScheme();
  const { themeMode } = useThemeStore();
  const currentPlan = usePlanStore(state => state.currentPlan);

  // Determine which theme to use
  const getActualTheme = () => {
    if (themeMode === 'auto') {
      return systemColorScheme || 'light';
    }
    return themeMode;
  };

  const actualTheme = getActualTheme();
  const isDarkMode = actualTheme === 'dark';
  const theme = isDarkMode ? CustomDarkTheme : CustomLightTheme;

  return (
  <NavigationContainer theme={theme}>
  <Stack.Navigator
    initialRouteName={currentPlan ? 'Plan' : 'CreatePlan'}
    screenOptions={{
      headerStyle: {
        backgroundColor: theme.colors.card,
      },
      headerTintColor: theme.colors.text,
      headerTitleStyle: {
        color: theme.colors.text,
      },
      cardStyle: {
        backgroundColor: theme.colors.background,
      },
    }}
  >
    <Stack.Screen 
      name="CreatePlan" 
      component={CreatePlanScreen}
      options={{ 
        title: 'PlanBuddy',
        headerRight: () => <ThemeToggle />,
      }}
    />

    <Stack.Screen 
      name="Plan" 
      component={PlanScreen}
      options={{ 
        title: 'Your Plan',
        headerRight: () => <ThemeToggle />,
      }}
    />
  </Stack.Navigator>
</NavigationContainer>

  );
}
