// Created By - sharad yadav //

import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
  TouchableOpacity,
  useColorScheme,
  ToastAndroid
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import colors from "../configs/colors";
import {
  FontAwesome,
  Entypo,
  MaterialCommunityIcons,
  MaterialIcons,
  AntDesign,
  Foundation,
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../context/AppContext";
import { useTranslation } from "react-i18next";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

const LanguageSettings = () => {
  const [mode, setMode] = useState("");
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const [dark, setIsdark] = useState(false);
  const { colors, setIsDark, appLanguage, setAppLanguage } = context;

  const { t, i18n } = useTranslation();

  useEffect(() => {
    setIsdark(context.dark);
  }, [mode, appLanguage]);

  const submitLanguge = (lang) => {
    setAppLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const submitMode = (val) => {
    setIsDark(val);
    setMode(val);
  };

  return (
    <SafeAreaView
      style={[
        Styles.container,
        { backgroundColor: dark ? colors.primary : colors.text },
      ]}
    >
      <Header leftIconName="arrow-back" />
      <View style={Styles.heading}>
        <Text
          style={[
            Styles.about,
            {
              color: dark ? "white" : "black",
              fontFamily: "Nunito700",
              fontSize: 18,
            },
          ]}
        >
          {t("Language I understand very well")}
        </Text>
      </View>
      <View
        style={[
          Styles.details,
          { backgroundColor: dark ? colors.primary : colors.text },
        ]}
      >
        <TouchableOpacity
          style={[
            Styles.contactDetails,
            { borderTopColor: "lightgrey", borderWidth: dark ? 0 : 1 },
          ]}
          onPress={() => submitLanguge("hi")}
        >
          <FontAwesome name="book" size={24} color={dark ? "white" : "black"} />
          <Text
            style={[
              Styles.contactText,
              {
                color: dark ? "white" : "grey",
                fontFamily: "Raleway600",
                fontSize: 13,
              },
            ]}
          >
            {t("Hindi")}
          </Text>
          {appLanguage == "hi" ? (
            <FontAwesome
              name="check-circle"
              size={20}
              color={"#CCDA46"}
              style={{ position: "absolute", right: 10 }}
            />
          ) : null}
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            Styles.contactDetails,
            { borderTopWidth: 0, borderWidth: dark ? 0 : 1 },
          ]}
          onPress={() => submitLanguge("en")}
        >
          <Foundation
            name="book-bookmark"
            size={28}
            color={dark ? "white" : "black"}
          />
          <Text
            style={[
              Styles.contactText,
              {
                color: dark ? "white" : "grey",
                fontFamily: "Raleway600",
                fontSize: 13,
                alignSelf: "center",
              },
            ]}
          >
            {t("English")}
          </Text>
          {appLanguage == "en" ? (
            <FontAwesome
              name="check-circle"
              size={20}
              color={"#CCDA46"}
              style={{ position: "absolute", right: 10 }}
            />
          ) : null}
        </TouchableOpacity>
      </View>
      <View style={Styles.heading}>
        <Text
          style={[
            Styles.about,
            {
              color: dark ? "white" : "black",
              fontFamily: "Nunito700",
              fontSize: 18,
            },
          ]}
        >
          {t("I wanna see my app look in")}
        </Text>
      </View>
      <View
        style={[
          Styles.details,
          { backgroundColor: dark ? colors.primary : colors.text },
        ]}
      >
        <TouchableOpacity
          style={[
            Styles.contactDetails,
            { borderTopColor: "lightgrey", borderWidth: dark ? 0 : 1 },
          ]}
          onPress={() => [submitMode(true)]}
        >
          <MaterialIcons
            name="nightlight-round"
            size={24}
            color={dark ? "white" : "black"}
          />
          <Text
            style={[
              Styles.contactText,
              {
                color: dark ? "white" : "grey",
                fontFamily: "Raleway600",
                fontSize: 13,
              },
            ]}
          >
            {t("Dark")}
          </Text>
          {mode == "dark" || dark ? (
            <FontAwesome
              name="check-circle"
              size={20}
              color={"#CCDA46"}
              style={{ position: "absolute", right: 10 }}
            />
          ) : null}
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            Styles.contactDetails,
            { borderTopWidth: 0, borderWidth: dark ? 0 : 1 },
          ]}
          onPress={() => [submitMode(false)]}
        >
          <MaterialCommunityIcons
            name="lightbulb-on"
            size={24}
            color={dark ? "white" : "black"}
          />
          <Text
            style={[
              Styles.contactText,
              {
                color: dark ? "white" : "grey",
                fontFamily: "Raleway600",
                fontSize: 13,
              },
            ]}
          >
            {t("White")}
          </Text>
          {mode == "light" || dark === false ? (
            <FontAwesome
              name="check-circle"
              size={20}
              color={"#CCDA46"}
              style={{ position: "absolute", right: 10 }}
            />
          ) : null}
        </TouchableOpacity>
      </View>
      <View
        style={{
          width: "95%",
          position: "absolute",
          bottom: 25,
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: "#F6FA00",
            paddingVertical: 12,
            alignItems: "center",
            justifyContent: "center",
            width: "96%",
            borderRadius: 5,
            // marginTop: "4%",
          }}
          onPress={() => {
            ToastAndroid.showWithGravityAndOffset(
              "Setting saved!!",
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50
            );
            navigation.goBack();
          }}
        >
          <Text style={{ color: "black", fontSize: 17, fontWeight: "600" }}>
            {t("Save")}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LanguageSettings;

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  heading: {
    width: "100%",
    alignItems: "center",
    marginTop: 25,
  },
  about: {
    lineHeight: 37.36,
  },
  contactText: {
    fontSize: 12,
    lineHeight: 28.36,
    marginLeft: 8,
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
    height: "auto",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  contactDetails: {
    width: "100%",
    height: 50,
    borderBottomColor: colors.lightGrey,
    borderWidth: 1,
    // borderColor: "black",
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 10,
  },
});
