import React, { useContext } from "react";
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  FlatList,
  StatusBar,
  ImageBackground,
} from "react-native";
import Constants from "expo-constants";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import Colors from "../configs/colors";
import Header from "../components/Header";
import AppContext from "../context/AppContext";
import colors from "../configs/colors";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

const CustomerHelp = () => {
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const {t} = useTranslation();

  return (
    <View
      style={[
        styles.mastercontainer,
        { backgroundColor: dark ? "#121212" : colors.text },
      ]}
    >
      <View
        style={[
          styles.container,
          { backgroundColor: dark ? colors.primary : colors.text },
        ]}
      >
        <Header leftIconName="menu-outline" />
        <Text style={[styles.text, { color: dark ? colors.text : "black" }]}>
          {t("Contact admin if you have any trouble.")}
        </Text>
        <View
          style={{
            alignSelf: "center",
            alignItems: "center",
            marginTop: 105,
            backgroundColor: dark ? colors.primary : colors.text,
          }}
        >
          <Image
            source={require("../assets/help.png")}
            style={{
              width: 250,
              height: 250,
            }}
          />
        </View>
        <View style={{ alignItems: "center", marginTop: "52%" }}>
          <TouchableOpacity
            style={{
              backgroundColor: Colors.primary,
              paddingVertical: 12,
              alignItems: "center",
              justifyContent: "center",
              width: "94%",
              borderRadius: 2,
            }}
            onPress={() => navigation.navigate("CusSafety")}
          >
            <Text style={{ color: "black", fontFamily: "Nunito700" }}>
              {t("Call Immediately")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default CustomerHelp;

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    fontFamily: "Nunito700",
    justifyContent: "center",
    textAlign: "center",
    marginTop: 50,
  },
  mastercontainer: {
    flex: 1,
    alignItems: "center",
    backgroundColor: colors.white,
    height: windowheight,
  },
  container: {
    flex: 1,
    width: "100%",
    borderRadius: 10,
  },
  headerContainer: {
    width: "100%",
  },
});
