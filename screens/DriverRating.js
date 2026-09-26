import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Dimensions,
} from "react-native";
import React, { useContext } from "react";
import moment from "moment/moment";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import AntDesign from "react-native-vector-icons/AntDesign";
import { FontAwesome5 } from "@expo/vector-icons";
import { Fontisto } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { FontAwesome } from "@expo/vector-icons";
import { Dropdown } from "react-native-element-dropdown";
import Colors from "../configs/colors";
import { useState } from "react";
import Header from "../components/Header";
import AppContext from "../context/AppContext";
import { useTranslation } from "react-i18next";

const { Width, Height } = Dimensions.get("window");

const DriverRating = (props) => {
  const [isFocus, setIsFocus] = useState(0);
  const [star, setStar] = useState(0);
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const {t} = useTranslation();

  const pressIssue = (id) => {
    setIsFocus(id);
  };

  const pressStar = (id) => {
    setStar(id);
  };

  return (
    <View
      style={[
        styles.mastercontainer,
        { backgroundColor: dark ? "#121212" : colors.text },
      ]}
    >
      <Header leftIconName="menu-outline" />
      <View
        style={[
          styles.container,
          {
            backgroundColor: dark ? colors.primary : "#F6F6F6",
            borderWidth: dark ? 0 : 1,
          },
        ]}
      >
        <View style={{ alignItems: "center" }}>
          <Image
            source={require("../assets/driver1.png")}
            style={{
              position: "absolute",
              bottom: -50,
            }}
          />
        </View>

        <ScrollView contentContainerStyle={styles.inputField}>
          <Text
            style={{
              fontSize: 24,
              fontFamily: "Nunito600",
              color: dark ? colors.text : colors.primary,
            }}
          >
            {t("Good")}
          </Text>
          <View style={styles.starIcon}>
            <Ionicons
              onPress={() => pressStar(1)}
              name={star >= 1 ? "star-sharp" : "star-outline"}
              style={{ marginHorizontal: 3 }}
              size={40}
              color="orange"
            />
            <Ionicons
              onPress={() => pressStar(2)}
              name={star >= 2 ? "star-sharp" : "star-outline"}
              style={{ marginHorizontal: 3 }}
              size={40}
              color="orange"
            />
            <Ionicons
              onPress={() => pressStar(3)}
              name={star >= 3 ? "star-sharp" : "star-outline"}
              style={{ marginHorizontal: 3 }}
              size={40}
              color="orange"
            />
            <Ionicons
              onPress={() => pressStar(4)}
              name={star >= 4 ? "star-sharp" : "star-outline"}
              style={{ marginHorizontal: 3 }}
              size={40}
              color="orange"
            />
            <Ionicons
              onPress={() => pressStar(5)}
              name={star >= 5 ? "star-sharp" : "star-outline"}
              style={{ marginHorizontal: 3 }}
              size={40}
              color="orange"
            />
          </View>
          <Text
            style={{
              fontFamily: "Nunito600",
              marginTop: 10,
              color: dark ? colors.text : colors.primary,
            }}
          >
            {t("What could be improved")}
          </Text>
          <View style={styles.inputBox}>
            <TouchableOpacity
              style={[
                styles.inputButton,
                {
                  backgroundColor:
                    isFocus == 1
                      ? Colors.grey
                      : dark
                      ? colors.primary
                      : Colors.white,
                },
              ]}
              onPress={() => pressIssue(1)}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Raleway600",
                  color: dark ? colors.text : colors.primary,
                }}
              >
                {t("Mechanical Issue")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.inputButton,
                {
                  backgroundColor:
                    isFocus == 2
                      ? Colors.grey
                      : dark
                      ? colors.primary
                      : Colors.white,
                },
              ]}
              onPress={() => pressIssue(2)}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Raleway600",
                  color: dark ? colors.text : colors.primary,
                }}
              >
                {t("Vehicle Cleanliness")}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputBox}>
            <TouchableOpacity
              style={[
                styles.inputButton,
                {
                  backgroundColor:
                    isFocus == 3
                      ? Colors.grey
                      : dark
                      ? colors.primary
                      : Colors.white,
                },
              ]}
              onPress={() => pressIssue(3)}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Raleway600",
                  color: dark ? colors.text : colors.primary,
                }}
              >
                {t("Aggressive Driving")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.inputButton,
                {
                  backgroundColor:
                    isFocus == 4
                      ? Colors.grey
                      : dark
                      ? colors.primary
                      : Colors.white,
                },
              ]}
              onPress={() => pressIssue(4)}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Raleway600",
                  color: dark ? colors.text : colors.primary,
                }}
              >
                {t("Pick-up too far away")}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputBox}>
            <TouchableOpacity
              style={[
                styles.inputButton,
                {
                  backgroundColor:
                    isFocus == 5
                      ? Colors.grey
                      : dark
                      ? colors.primary
                      : Colors.white,
                },
              ]}
              onPress={() => pressIssue(5)}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Raleway600",
                  color: dark ? colors.text : colors.primary,
                }}
              >
                {t("Rude Behavior")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.inputButton,
                {
                  backgroundColor:
                    isFocus == 6
                      ? Colors.grey
                      : dark
                      ? colors.primary
                      : Colors.white,
                },
              ]}
              onPress={() => pressIssue(6)}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Raleway600",
                  color: dark ? colors.text : colors.primary,
                }}
              >
                {t("Other")}
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={[
              styles.input,
              { backgroundColor: dark ? colors.primary : colors.text },
            ]}
          >
            <TextInput
              placeholder={t("Write additional review.")}
              multiline={true}
              style={{
                fontFamily: "Raleway500",
                fontSize: 13,
                color: dark ? colors.text : "black",
              }}
              placeholderTextColor={dark ? colors.text : "black"}
            />
          </View>
          <View
            style={{
              marginHorizontal: "4%",
              marginBottom: "5%",
              width: "95%",
            }}
          >
            <TouchableOpacity
              style={{
                backgroundColor: Colors.primary,
                paddingVertical: 12,
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                borderRadius: 4,
                // marginTop: "4%",
              }}
              onPress={() => alert("account created")}
            >
              <Text
                style={{
                  color: "black",
                  fontSize: 15,
                  fontFamily: "Nunito700",
                }}
              >
                {t("Submit")}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default DriverRating;

const styles = StyleSheet.create({
  mastercontainer: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.white,
    height: Height,
  },
  container: {
    width: "95%",
    height: "auto",
    borderWidth: 1,
    borderColor: "#DCDCDC",
    borderRadius: 5,
    backgroundColor: "#F6F6F6",
    marginTop: "30%",
  },
  headerContainer: {
    width: "100%",
  },
  inputField: {
    width: "100%",
    alignItems: "center",
    top: 60,
    marginBottom: 60,
  },
  middilecontent: {
    width: "80%",
    justifyContent: "space-between",
    alignItems: "center",
    // marginBottom: 140,
  },
  input: {
    height: 100,
    width: "95%",
    margin: 10,
    borderWidth: 1,
    borderColor: Colors.grey,
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
  },
  inputBox: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  inputButton: {
    borderWidth: 1,
    borderColor: Colors.grey,
    padding: 6,
    height: 40,
    borderRadius: 6,
    width: "45%",
    margin: 10,
    alignItems: "center",
  },
  dropdown: {
    height: 40,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  dropdown1: {
    height: 40,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginBottom: "3%",
  },
  middilecontent: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: "3%",
  },
  placeholderStyle: {
    fontSize: 14,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 25,
  },
  starIcon: {
    alignItems: "center",
    flexDirection: "row",
  },
  icon1: {
    position: "absolute",
    left: 16,
    top: 70,
  },
  lastcontainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: "6%",
  },
});
