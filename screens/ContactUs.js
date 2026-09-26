import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import React, { useContext } from "react";
import { useNavigation } from "@react-navigation/native";
import { AntDesign } from "@expo/vector-icons";
import Header from "../components/Header";
import AppContext from "../context/AppContext";
import { useTranslation } from "react-i18next";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

const ContactUs = () => {
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const navigation = useNavigation();
  const { t } = useTranslation();
  // console.log(dark);

  return (
    <SafeAreaView
      style={[
        Styles.container,
        { backgroundColor: dark ? "#121212" : colors.text },
      ]}
    >
      <Header leftIconName="arrow-back" />
      <View style={Styles.heading}>
        <Text
          style={[Styles.about, { color: dark ? colors.text : colors.primary }]}
        >
          {t("I want to contact you")}
        </Text>
      </View>
      <View style={Styles.details}>
        <TouchableOpacity
          style={[
            Styles.contactDetails,
            {
              borderWidth: dark ? 0 : 1,
              backgroundColor: dark ? colors.primary : "#F7F7F7",
            },
          ]}
          onPress={() => alert("CALL US")}
        >
          <Image
            source={require("../assets/phone_Icon.png")}
            style={{
              height: 86,
              width: 86,
            }}
          />
          <Text
            style={[
              Styles.contactText,
              { color: dark ? colors.text : colors.primary },
            ]}
          >
            {t("CALL US")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            Styles.contactDetails,
            {
              borderWidth: dark ? 0 : 1,
              backgroundColor: dark ? colors.primary : "#F7F7F7",
            },
          ]}
          onPress={() => alert("MAIL US")}
        >
          <Image
            source={require("../assets/email_Icon.png")}
            style={{
              height: 86,
              width: 86,
            }}
          />
          <Text
            style={[
              Styles.contactText,
              { color: dark ? colors.text : colors.primary },
            ]}
          >
            {t("MAIL US")}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ContactUs;

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "white",
  },
  heading: {
    width: "100%",
    alignItems: "center",
    marginTop: 25,
  },
  about: {
    fontFamily: "Nunito700",
    fontSize: 22,
    lineHeight: 37.36,
  },
  contactText: {
    fontFamily: "Nunito700",
    fontSize: 16,
    lineHeight: 38,
  },
  headerContainer: {
    width: "100%",
    height: 60,
    justifyContent: "center",
    borderColor: "lightgrey",
    paddingLeft: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 10,
  },
  details: {
    width: "100%",
    flexDirection: "row",
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  contactDetails: {
    width: "46%",
    height: 158,
    borderWidth: 1,
    borderColor: "#E1E1E1",
    borderRadius: 10,
    margin: 10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "white",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.29,
    shadowRadius: 1,
    elevation: 1,
  },
});
