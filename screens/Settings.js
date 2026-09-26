import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React, { useContext } from "react";
import AntDesign from "react-native-vector-icons/AntDesign";
import {
  FontAwesome5,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import Colors from "../configs/colors";
import { useState } from "react";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import colors from "../configs/colors";
import AppContext from "../context/AppContext";
import { clearUserData } from "../utils/Utils";
import { useTranslation } from "react-i18next";

const Settings = (props) => {
  const navigation = useNavigation();
  const [isFocus, setIsFocus] = useState(0);
  const [star, setStar] = useState(0);
  const context = useContext(AppContext);
  const { dark, colors,unsetUserData } = context;
  const {t} = useTranslation();

  const LogOut_To_User = () => {
     clearUserData("userData");
     unsetUserData();
     clearUserData("user_token");
     clearUserData("user_id");
     clearUserData("refresh_token");
     clearUserData("dest_address")
    clearUserData("pickup_address")
    clearUserData("pickup_lat")
    clearUserData("pickup_lng")
    clearUserData("dest_lat")
    clearUserData("dest_lng")
  }

  const NAV_LINK_DATA = [
    {
      id: "1",
      text: "Rules & Regulations",
      icon: (
        <MaterialCommunityIcons
          name="book-open-page-variant-outline"
          size={24}
          color={dark ? colors.text : colors.primary}
        />
      ),
      screen: "TermPolicyRules",
    },
    {
      id: "2",
      text: "About Us",
      icon: (
        <AntDesign
          name="infocirlce"
          size={24}
          color={dark ? colors.text : colors.primary}
        />
      ),
      screen: "AboutUs",
    },
    {
      id: "3",
      text: "Contact Us",
      icon: (
        <MaterialIcons
          name="contact-phone"
          size={24}
          color={dark ? colors.text : colors.primary}
        />
      ),
      screen: "ContactUs",
    },
    {
      id: "4",
      text: "Language",
      icon: (
        <MaterialIcons
          name="contacts"
          size={24}
          color={dark ? colors.text : colors.primary}
        />
      ),
      screen: "LanguageSettings",
    },
  ];

  return (
    <View
      style={[
        styles.mastercontainer,
        { backgroundColor: dark ? colors.primary : colors.text },
      ]}
    >
      <Header leftIconName="menu-outline" />
      <FlatList
        data={NAV_LINK_DATA}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate(item.screen)}
            style={[
              styles.navLinkItem,
              {
                backgroundColor: dark ? colors.primary : colors.text,
                borderBottomWidth: dark ? 0 : 1,
                paddingTop: dark ? 10 : 0
              },
            ]}
          >
            <View style={[styles.navLinkLogo]}>{item.icon}</View>
            <Text
              style={[
                styles.navLinkText,
                { color: dark ? colors.text : colors.primary },
              ]}
            >
              {t(item.text)}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        style={styles.navLinkList}
      />
      <View
        style={{
          width: "100%",
          height: 50,
          position: "absolute",
          bottom: "3%",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: "#F6FA00",
            height: 45,
            justifyContent: "center",
            width: "90%",
            borderRadius: 5,
            flexDirection: "row",
            alignItems: "center",
            alignSelf: "center",
          }}
          onPress={() => LogOut_To_User()}
        >
          <AntDesign name="logout" size={24} color="black" />
          <Text
            style={{
              color: colors.black,
              fontSize: 18,
              fontFamily: "Raleway600",
              marginLeft: 10,
              alignSelf: "center",
              marginBottom: 5,
            }}
          >
            {t("Log Out")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  mastercontainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  headerContainer: {
    width: "100%",
  },
  navLinkItem: {
    flexDirection: "row",
    alignItems: "center",
    height: 38,
    marginVertical: 6,
    borderBottomWidth: 1,
    borderColor: "#E8E8E8",
    paddingBottom: 8,
  },
  navLinkList: {
    top: 7,
  },
  navLinkLogo: {
    resizeMode: "contain",
    height: 30,
    width: 30,
    marginLeft: 8,
  },
  navLinkText: {
    height: 32,
    fontSize: 18,
    color: "#000000",
    marginHorizontal: 7,
    fontFamily: "Raleway600",
  },
});
