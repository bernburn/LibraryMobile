import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BookForm from "./screens/BookForm.js";
import ConfirmationScreen from "./screens/ConfirmationScreen.js"; 

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Book Form">
        <Stack.Screen name="Book Form" component={BookForm} />
        <Stack.Screen name="Submitted" component={ConfirmationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};