import { createStackNavigator } from "@react-navigation/stack";
import MobileVerification from "../../screens/Auth/MobileVerification";
import OtpVerification from "../../screens/Auth/OtpVerification";
import Signup from "../../screens/Auth/Signup";
import TermsandCondition from "../../screens/TermsandCondition";

const Stack = createStackNavigator();

const LoginStack = () => {

  return (
    <Stack.Navigator initialRouteName={"MobileVerification"}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
        name="MobileVerification"
        component={MobileVerification}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="OtpVerification"
        component={OtpVerification}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="Signup"
        component={Signup}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="TermsandCondition"
        component={TermsandCondition}
      />
    </Stack.Navigator>
  );

};

export default LoginStack;
