import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {LoginScreen} from './src/screens/LoginScreen';
import {RegisterScreen} from './src/screens/RegisterScreen';
import {MainScreen} from './src/screens/MainScreen';
import {UploadScreen} from './src/screens/UploadScreen';
import {ArmStretchScreen} from './src/screens/ArmStretchScreen';
import {StandUpScreen} from './src/screens/StandUpScreen';
import {AnkleMeasureScreen} from './src/screens/AnkleMeasureScreen';
import {AppHeader} from './src/navigation/AppHeader';
import {RootStackParamList} from './src/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen 
            name="Login" 
            component={LoginScreen}
            options={{
              header: () => <AppHeader title="로그인" />, 
            }} 
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen}
            options={{ header: () => <AppHeader title="회원가입" /> }}
          />
          <Stack.Screen 
            name="Main" 
            component={MainScreen}
            options={{ header: () => <AppHeader title="메인" /> }}
          />
          <Stack.Screen 
            name="Upload" 
            component={UploadScreen}
            options={{ header: () => <AppHeader title="업로드" /> }}
          />
          <Stack.Screen 
            name="ArmStretch" 
            component={ArmStretchScreen}
            options={{ header: () => <AppHeader title="팔 뻗기" /> }}
          />
          <Stack.Screen 
            name="StandUp" 
            component={StandUpScreen}
            options={{ header: () => <AppHeader title="일어나기" /> }}
          />
          <Stack.Screen 
            name="AnkleMeasure" 
            component={AnkleMeasureScreen}
            options={{ header: () => <AppHeader title="발목 측정" /> }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;