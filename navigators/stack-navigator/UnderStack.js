import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import Home from "../../screens/Home";
import CustomerBiding from "../../screens/CustomerBiding";
import DriverApper from "../../screens/DriverAppear/DriverAppear";
import DriverRating from "../../screens/DriverRating";
import CusRideHistory from "../../screens/CusRideHistory";
import PrivacyPolicy from "../../screens/PrivacyPolicy";
import TermPolicyRules from "../../screens/TermPolicyRules";
import ContactUs from "../../screens/ContactUs";
import LanguageSettings from "../../screens/LanguageSettings";
import DarkMode from "../../screens/DarkMode";
import CusSafety from "../../screens/CusSafety";
import CusDriverSearch from "../../screens/CusDriverSearch";
import CusRideInvoice from "../../screens/CusRideInvoice";
import CusDriverDetails from "../../screens/CusDriverDetails";
import CusDrivercancel from "../../screens/CusDrivercancel";
import PickupLocation from "../../screens/PickupLocation";
import SplashScreen from "../../screens/Splash";
import CustomerHelp from "../../screens/CustomerHelp";
import Cusprofile from "../../screens/Cusprofile";
import Faq from "../../screens/Faq";
import Settings from "../../screens/Settings";
import AboutUs from "../../screens/AboutUs";
import ShareApp from "../../screens/ShareApp";
import VehiclesTrack from "../../screens/VehiclesTrack";
import CancelTrip from "../../screens/CancelTrip";
import FinishTrip from "../../screens/FinishTrip";
import TripTrack from "../../screens/TripTrack";

const Stack = createStackNavigator();

const UnderStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name='HomeScreen' component={Home} />
      <Stack.Screen name='CustomerBiding' component={CustomerBiding} />
      <Stack.Screen name='DriverApper' component={DriverApper} />
      <Stack.Screen name='DriverRating' component={DriverRating} />
      <Stack.Screen name='CusRideHistory' component={CusRideHistory} />
      <Stack.Screen name='PrivacyPolicy' component={PrivacyPolicy} />
      <Stack.Screen name='TermPolicyRules' component={TermPolicyRules} />
      <Stack.Screen name='ContactUs' component={ContactUs} />
      <Stack.Screen name='LanguageSettings' component={LanguageSettings} />
      <Stack.Screen name='DarkMode' component={DarkMode} />
      <Stack.Screen name='CancelTrip' component={CancelTrip} />
      <Stack.Screen name='FinishTrip' component={FinishTrip} />
      <Stack.Screen name='TripTrack' component={TripTrack} />


      <Stack.Screen name='VehiclesTrack' component={VehiclesTrack} />
      <Stack.Screen name='CusSafety' component={CusSafety} />
      <Stack.Screen name='CusDriverSearch' component={CusDriverSearch} />
      <Stack.Screen name='CusRideInvoice' component={CusRideInvoice} />
      <Stack.Screen name='CusDriverDetails' component={CusDriverDetails} />
      <Stack.Screen name='CusDrivercancel' component={CusDrivercancel} />
      <Stack.Screen name='PickupLocation' component={PickupLocation} />
      <Stack.Screen name='SplashScreen' component={SplashScreen} />
      <Stack.Screen name='CustomerHelp' component={CustomerHelp} />
      <Stack.Screen name='Profile' component={Cusprofile} />
      <Stack.Screen name='Faq' component={Faq} />
      <Stack.Screen name='Settings' component={Settings} />
      <Stack.Screen name='AboutUs' component={AboutUs} />
      <Stack.Screen name='Help' component={CustomerHelp} />
      <Stack.Screen name='ShareApp' component={ShareApp} />
    </Stack.Navigator>
  );
};

export default UnderStack;
