import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import React from "react";
import moment from "moment/moment";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import AntDesign from "react-native-vector-icons/AntDesign";
import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import { Fontisto } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { FontAwesome } from "@expo/vector-icons";
import { Dropdown } from "react-native-element-dropdown";
import Colors from "../configs/colors";
import { useState } from "react";
import Header from "../components/Header";
import { AccordionList } from "accordion-collapse-react-native";

const PrivacyPolicy = (props) => {
  return (
    <>
      <View style={styles.headerContainer}>
        <Header
          leftIconName="menu-outline"
          headerStyle={{
            borderColor: "#E6E6E6",
            borderBottomWidth: 1,
            width: "100%",
            paddingTop: -10,
          }}
        />
      </View>
      <Text style={styles.title}>Privacy policy</Text>
      <ScrollView contentContainerStyle={styles.mastercontainer}>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
        <View>
          <Text style={styles.listHeaderText}>Lorem Ipsum is simply dummy</Text>
          <Text style={styles.listBodyText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took.
          </Text>
        </View>
      </ScrollView>
    </>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  mastercontainer: {
    backgroundColor: Colors.white,
    padding: 10,
  },
  headerContainer: {
    width: "100%",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 22.8,
    paddingVertical: 8,
    padding: 10,
  },
  listHeaderText: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 25.02,
    textAlign: "justify",
    marginBottom: 6,
  },
  listBodyText: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 21.81,
    textAlign: "justify",
    marginBottom: 12,
  },
});
