// Created By - sharad yadav //

import React, { useContext, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import Header from "../components/Header";
import { Feather, FontAwesome5, Ionicons, Fontisto } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Dropdown } from "react-native-element-dropdown";
import moment from "moment/moment";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import AppContext from "../context/AppContext";
import { useTranslation } from "react-i18next";

const windowHeight = Dimensions.get("window").height;
const windowWidth = Dimensions.get("window").width;

const data = [
  { label: "Cancel", value: "CANCEL" },
  { label: "Pending", value: "PENDING" },
  { label: "Complete", value: "COMPLETE" },
  { label: "All", value: "ALL" },
];

const dataList = [
  {
    id: 1,
    car: "SUV Sedan",
    pickup: "23 street station",
    destination: "85 west graveyard",
    pay_mode: "Cash",
    status: "CANCEL",
    price: "500",
    ride_date: "15-02-2023 ",
    image: require("../assets/svu.png"),
  },
];

const CusRideHistory = (props) => {
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [isFocus, setIsFocus] = useState(false);
  const [showFocus, setShowFocus] = useState(false);
  const [Status, setStatus] = useState("ALL");
  const [rideData, setrideData] = useState([]);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [date, setDate] = useState(new Date());
  const {t} = useTranslation();


  useEffect(() => {
    let arr = dataList ?? [];
    setrideData(Status == "ALL" ? arr : arr.filter((item)=>item.status == Status));
  }, [Status]);

  const getData = () => {
    console.log(date);
  }

  return (
    <View
      style={[
        styles.mainContainer,
        { backgroundColor: dark ? colors.primary : colors.text },
      ]}
    >
      <View
        style={{
          height: "100%",
          // paddingBottom: "25%",
          backgroundColor: dark ? "#121212" : colors.text,
        }}
      >
        <Header leftIconName="menu-outline" />
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            paddingHorizontal: 10,
            marginTop: 25,
            marginBottom: 10,
          }}
        >
          <TouchableOpacity style={{width:"auto", flexDirection: "row"}}>
            <Fontisto
              name="date"
              size={24}
              color={dark ? colors.text : "black"}
              style={{ marginRight: 5 }}
              onPress={() => setDatePickerVisibility(!isDatePickerVisible)}
            />
            <DateTimePickerModal
              isVisible={isDatePickerVisible}
              mode={props.mode}
              onConfirm={(date) => {
                setDatePickerVisibility(!isDatePickerVisible)
                // setDate(moment(date).subtract(10, 'days').calendar())               
                getData()
              }}
              onCancel={() => setDatePickerVisibility(!isDatePickerVisible)}
              isDarkModeEnabled={true}
            />
          </TouchableOpacity>
          <View style={{ width: "auto" }}>
            <Dropdown
              style={[
                styles.dropdown,
                {
                  borderWidth: 0,
                  backgroundColor: dark ? "#121212" : colors.text,
                },
              ]}
              placeholderStyle={[
                styles.placeholderStyle,
                { color: dark ? colors.text : "#2B2B2B" },
              ]}
              selectedTextStyle={[
                styles.selectedTextStyle,
                { color: dark ? "#121212" : "white", marginLeft: 8 },
              ]}
              containerStyle={{
                backgroundColor: dark ? colors.primary : "white",
                borderWidth: 0,
              }}
              itemTextStyle={{ color: dark ? "white" : "black" }}
              iconStyle={styles.iconStyle}
              data={data}
              // search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder=""
              searchPlaceholder={t("Search...")}
              value={Status}
              onFocus={() => setShowFocus(true)}
              onBlur={() => setShowFocus(false)}
              onChange={(item) => {
                setStatus(item.value);
                setIsFocus(false);
              }}
              renderRightIcon={() => (
                <Feather
                  name="filter"
                  size={26}
                  color={dark ? colors.text : colors.primary}
                  // onPress={() => filterByStatus()}
                />
              )}
            />
          </View>
        </View>
        <FlatList
          data={rideData}
          renderItem={({ item }) => (
            <View style={{ alignItems: "center" }}>
              <TouchableOpacity
                style={[
                  styles.innerList,
                  styles.boxWithShadow,
                  {
                    shadowColor: dark ? "#fff" : "#000",
                    marginHorizontal: 1,
                    marginVertical: 7,
                    paddingBottom: 10,
                    paddingTop: 10,
                    position: "relative",
                    backgroundColor: dark ? colors.primary : "#F5F5F5",
                    borderColor: dark ? colors.primary : "#E8E8E8",
                  },
                ]}
                onPress={() => navigation.navigate("CusRideInvoice")}
              >
                <View style={{ width: "23%", alignItems: "center" }}>
                  <Image style={styles.image} source={item.image} />
                </View>
                <View style={{ width: "75%", paddingLeft: 6 }}>
                  <View style={styles.titleSection}>
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.titleName,
                        {
                          color: dark ? colors.text : colors.primary,
                          fontFamily: "Raleway500",
                        },
                      ]}
                    >
                      <Text
                        style={{
                          fontSize: 14,
                          fontFamily: "Raleway600",
                          color: dark ? colors.text : colors.primary,
                        }}
                      >
                        {t("Car")} :
                      </Text>{" "}
                      {item.car}
                    </Text>
                    <Text
                      style={[
                        styles.rideDate,
                        { color: dark ? colors.text : colors.primary },
                      ]}
                    >
                      {item.ride_date}
                    </Text>
                  </View>
                  <View style={styles.titleSection}>
                    <View>
                      <Text
                        style={[
                          styles.titleName,
                          { color: dark ? colors.text : colors.primary },
                        ]}
                      >
                        <Ionicons
                          name="location-outline"
                          size={12}
                          color={dark ? colors.text : colors.primary}
                        />
                        {item.pickup}
                      </Text>
                      <Text
                        style={[
                          styles.titleName,
                          { color: dark ? colors.text : colors.primary },
                        ]}
                      >
                        <Ionicons
                          name="location-outline"
                          size={12}
                          color={dark ? colors.text : colors.primary}
                        />
                        {item.destination}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.titleName,
                        {
                          fontFamily: "Nunito700",
                          fontSize: 14,
                          color:
                            item.status == "COMPLETE"
                              ? "#279600"
                              : item.status == "CANCEL"
                              ? "#FF0000"
                              : "#FF8A00",
                        },
                      ]}
                    >
                      {t(item.status)}
                    </Text>
                  </View>
                  <View style={styles.titleSection}>
                    <Text
                      style={[
                        styles.titleName,
                        {
                          color: dark ? colors.text : colors.primary,
                          fontFamily: "Raleway500",
                          fontSize: 13,
                        },
                      ]}
                    >
                      <Text
                        style={{
                          fontSize: 13,
                          fontFamily: "Raleway600",
                          color: dark ? colors.text : colors.primary,
                        }}
                      >
                        {t("Payment mode")}:{" "}
                      </Text>{" "}
                      {item.pay_mode}
                    </Text>
                    <Text
                      style={[
                        styles.titleName,
                        {
                          fontFamily: "Nunito700",
                          fontSize: 15,
                          color: dark ? colors.text : colors.primary,
                        },
                      ]}
                    >
                      ₹{item.price}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    width: windowWidth,
    height: windowHeight,
    backgroundColor: "white",
  },
  boxWithShadow: {
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 1 },
    // shadowOpacity: 1,
    // shadowRadius: 2,
    // elevation: 5,
  },
  innerList: {
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: "#F5F5F5",
    width: "94%",
    shadowColor: "1px",
    borderRadius: 5,
    borderWidth: 1,
    // borderColor: "#E8E8E8",
  },
  image: {
    width: 80,
    height: 40,
    alignItems: "center",
  },
  titleSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleName: {
    fontFamily: "Raleway600",
    fontSize: 12,
    color: "black",
  },
  rideDate: {
    fontFamily: "Nunito600",
    fontSize: 13,
    color: "black",
  },
  Icon: {
    width: "50%",
    flexDirection: "row",
    marginRight: 85,
    justifyContent: "space-between",
  },
  bottomSection: {
    width: 265,
  },
  priceText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "black",
  },
  time: {
    fontSize: 11,
    color: "black",
  },
  dropdown: {
    height: "auto",
    width: 120,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  placeholderStyle: {
    fontSize: 14,
    paddingLeft: 5,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  iconStyle: {
    width: 25,
    height: 25,
  },
});
export default CusRideHistory;
