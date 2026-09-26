import { createDrawerNavigator } from '@react-navigation/drawer';

import CustomDrawerContent from './CustomDrawerContent';
import Faq from '../../screens/Faq';
import Settings from '../../screens/Settings';
import RateOurApp from '../../screens/RateOurApp';
import ShareApp from '../../screens/ShareApp';
import Cusprofile from '../../screens/Cusprofile';
import CustomerHelp from '../../screens/CustomerHelp';
import AboutUs from '../../screens/AboutUs';
import CusSafety from '../../screens/CusSafety';
import UnderStack from '../stack-navigator/UnderStack';
import CusRideHistory from '../../screens/CusRideHistory';
import DriverRating from '../../screens/DriverRating';


const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {

  return (
    <Drawer.Navigator
    initialRouteName='Home'
      drawerContent={() => <CustomDrawerContent />}
      screenOptions={{
        headerShown: false
      }}
    >
      <Drawer.Screen name="Home" component={UnderStack}/>
      {/* <Drawer.Screen name="Profile" component={Cusprofile} />
      <Drawer.Screen name="RideHistory" component={CusRideHistory} />
      <Drawer.Screen name="Faq" component={Faq} />
      <Drawer.Screen name="Settings" component={Settings} />
      <Drawer.Screen name="AboutUs" component={AboutUs} />
      <Drawer.Screen name="Help" component={CustomerHelp} />
      <Drawer.Screen name="RateOurApp" component={DriverRating} />
      <Drawer.Screen name="ShareApp" component={ShareApp} />
      <Drawer.Screen name="CusSafety" component={CusSafety} /> */}
    
    </Drawer.Navigator>
  );

};

export default DrawerNavigator;
