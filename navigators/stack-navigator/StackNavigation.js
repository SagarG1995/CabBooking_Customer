import { createStackNavigator } from "@react-navigation/stack";
import DrawerNavigator from "../drawer-navigator/DrawerNavigator";

const Stack = createStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="Drawer"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Drawer" component={DrawerNavigator} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
