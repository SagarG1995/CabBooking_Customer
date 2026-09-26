import {
  Image,
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';

import {
  useNavigation,
} from '@react-navigation/native';

import {
  AntDesign,
  FontAwesome5,
  Entypo,
  Ionicons,
  FontAwesome,
} from '@expo/vector-icons';
import { useContext, useEffect, useState } from 'react';
import AppContext from '../../context/AppContext';
import { useTranslation } from 'react-i18next';
import Configs from '../../configs/Configs';
import { readData } from '../../utils/Utils';

const NavLink = ({ icon, text, screen }) => {
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const { dark, colors } = context;



  return (
    <View style={styles.content}>
      <TouchableOpacity
        onPress={() => navigation.navigate(screen)}
        style={[styles.navLinkItem, { borderColor: dark ? "#272c32" : "#E8E8E8" }]}
      >
        <View style={styles.navLinkLogo}>{icon}</View>
        <Text style={[styles.navLinkText, { color: dark ? colors.text : colors.primary }]}>{text}</Text>
      </TouchableOpacity>
    </View>
  );
};

const CustomDrawerContent = () => {
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const { dark, colors, userData } = context;
  const { t } = useTranslation();
  const [fullname, setfullname] = useState("")

  useEffect(() => {
    setFullName()
  }, [])

  const setFullName =async () => {
    let customer_data = await readData("customer_data")
    setfullname(customer_data?.fullname)
  }

  const NAV_LINK_DATA = [
    {
      id: '0',
      icon: <FontAwesome name="home" size={24} color={dark ? colors.text : colors.primary} />,
      text: 'Dashboard',
      screen: 'HomeScreen',
    },
    {
      id: '1',
      icon: <FontAwesome5 name="car-alt" size={24} color={dark ? colors.text : colors.primary} />,
      text: 'My Ride History',
      screen: 'CusRideHistory',
    },
    {
      id: '2',
      icon: <AntDesign name="questioncircle" size={24} color={dark ? colors.text : colors.primary} />,
      text: 'Faq',
      screen: 'Faq',
    },
    {
      id: '3',
      icon: <Ionicons name="settings-sharp" size={24} color={dark ? colors.text : colors.primary} />,
      text: 'Settings',
      screen: 'Settings',
    },

    {
      id: '4',
      icon: <Ionicons name="shield-checkmark" size={24} color={dark ? colors.text : colors.primary} />,
      text: 'Help',
      screen: 'CusSafety',
    },
    {
      id: '5',
      icon: <FontAwesome name="star-half-empty" size={24} color={dark ? colors.text : colors.primary} />,
      text: 'Rate Our App',
      screen: 'DriverRating',
    },
    {
      id: '6',
      icon: <Ionicons name="share-social" size={24} color={dark ? colors.text : colors.primary} />,
      text: 'Share App',
      screen: 'ShareApp',
    },

  ];

  return (
    <>
      <View style={[styles.container, { backgroundColor: dark ? colors.primary : colors.text }]}>
        <View style={[styles.header, { backgroundColor: dark ? colors.primary : colors.text, borderColor: dark ? "#272c32" : "#E8E8E8" }]}>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image
              source={userData.picture ? { uri: Configs.BASE_URL + userData.picture } : require("../../assets/noprofile.jpg")}
              resizeMode='contain'
              style={styles.logo}
            />
          </TouchableOpacity>

          <View style={styles.greeting}>
            <TouchableWithoutFeedback>
              <Text style={[styles.greetingText, { color: dark ? colors.text : colors.primary }]}>{t("Hi")}</Text>
            </TouchableWithoutFeedback>
            <TouchableWithoutFeedback onPress={() => navigation.navigate('Profile')}>
              <Text style={[styles.username, { color: dark ? colors.text : colors.primary }]}>
                {/* {userData.fullname ?? (userData.first_name ?? "" + " " + userData.last_name ?? "")} */}
                {fullname}
              </Text>
            </TouchableWithoutFeedback>
          </View>
          <TouchableWithoutFeedback onPress={() => navigation.navigate('Profile')}>
            <Entypo name="chevron-thin-right" size={28} color={dark ? colors.text : "#999999"} />
          </TouchableWithoutFeedback>
        </View>
        <FlatList
          data={NAV_LINK_DATA}
          renderItem={({ item }) => <NavLink icon={item.icon} text={t(item.text)} screen={item.screen} />}
          keyExtractor={item => item.id}
          style={styles.navLinkList}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: '5%',
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderColor: "#E8E8E8",
    top: 15
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 50,
    marginTop: -10
  },
  greeting: {
    justifyContent: 'space-between',
    marginTop: -10
  },
  greetingText: {
    fontSize: 20,
    color: '#000000',
    fontFamily: "Nunito600",
  },
  username: {
    fontSize: 20,
    color: '#000000',
    fontFamily: "Nunito600",
    width: 150
  },
  navLinkList: {
    padding: '5%',
  },
  content: {
    justifyContent: 'center',
    height: 40,
  },
  navLinkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    marginVertical: '4%',
    borderBottomWidth: 1,
    borderColor: "#E8E8E8"
  },
  navLinkLogo: {
    resizeMode: 'contain',
    justifyContent: 'center',
    height: 30,
    width: 30,
  },
  navLinkText: {
    marginHorizontal: '4%',
    fontSize: 18,
    color: '#000000',
    fontFamily: "Nunito700"
  },
});

export default CustomDrawerContent;
