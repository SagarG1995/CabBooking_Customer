// Created By - sharad yadav //


import {
  View,
  Text,
  Image,
  Button,
  Alert,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import React, { useContext, useEffect, useRef, useState, } from "react";
import Header from "../components/Header";

import {
  Ionicons,
  SimpleLineIcons,
  AntDesign,
  Entypo,
} from "@expo/vector-icons";
import io from "socket.io-client";

import { useNavigation } from "@react-navigation/native";
import RBSheet from "react-native-raw-bottom-sheet";
import SelectDropdown from "react-native-select-dropdown";
import AppContext from "../context/AppContext";
import { useTranslation } from "react-i18next";
import { Linking } from "react-native"
import { getCancelReasonList } from "../services/ApiServices";

const windoWidth = Dimensions.get("window").width;
const windoHeight = Dimensions.get("window").height;

const socketEndpoint = "https://ypc-book-server.onrender.com/";
const socket = io(socketEndpoint, {
  transports: ["websocket"],
});

const CusDriverDetails = ({ route }) => {
  const { data } = route.params;

  // console.log(data, "------------CusDriverDetails-------------");
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const { dark, colors, } = context;
  const sheetRef = useRef();
  const [otp, setOtp] = useState(data.otp);
  const { t } = useTranslation()
  const [cancelReason, setCancelReason] = useState([])
  const [selectedCancelationReason, setSelectedCancelationReason] = useState("")
  const [writtenCancelationReason, setWrittenCancelationReason] = useState("")
  const [formErrors, setFormErrors] = useState({});

  useEffect(function didMount() {
    //Sending User ID
    socket.emit("joinUserRoom", context.userData.id);
    socket.io.on("open", () => setConnection(true));
    socket.io.on("close", () => setConnection(false));

    socket.on("rideStarted", (data) => {
      navigation.navigate("TripTrack", { data: data });
    });

    getCancelReasonList()
      .then((res) => {
        console.log(res, "--------------getCancelReasonList------------");
        setCancelReason(res.data)
      })
      .catch((error) => {
        console.log(error.errors, "-------Error in getCancelReasonList----");
      })


    return function didUnmount() {
      socket.disconnect();
      socket.removeAllListeners();
    };
  }, []);

  const iconbutton = () => {
    return <AntDesign name="down" size={20} color={dark ? "white" : "black"} />
  };

  const cancleDriveOrder = () => {
    sheetRef.current.open();
  };

  const makeCall = (phoneNumber) => {
    if (phoneNumber !== null) {
      // phoneNumber = "+91" + phoneNumber;
      Linking.openURL(`tel:${phoneNumber}`);
    }
  };

  const validateData = () => {
    setFormErrors({});

    const errors = {};

    if (selectedCancelationReason == "") {
      errors.selectedCancelationReason = "Please Select Cancellation Reason";
    }

    if (writtenCancelationReason == "") {
      errors.writtenCancelationReason = "Describe Cancellation Reason";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return false;
    }

    return true;
  };

  const submit = () => {

    let cancelData = {
      selectedCancelationReason: selectedCancelationReason,
      writtenCancelationReason: writtenCancelationReason
    }
    if (validateData() === false) {
      return;
    } else {
      socket.emit("cancelTripCustomer", cancelData);
      sheetRef.current.close();

    }

  }

  return (
    <View
      style={[
        style.master,
        { backgroundColor: dark ? "#121212" : colors.text },
      ]}
    >
      <Header
        leftIconName="menu-outline"
      />
      <ScrollView>
        <View
          style={[
            style.container,
            { backgroundColor: dark ? colors.primary : "#F6F6F6", shadowColor: dark ? "#fff" : "#000", },
          ]}
        >
          <View style={style.ImageContainer}>
            <Image
              source={require("../assets/heroImage.png")}
              style={style.heroImage}
            />
          </View>
          <View style={style.textContainer}>
            <View style={style.textPostion}>
              <Text
                style={[
                  style.titleText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Driver Name")}:
              </Text>
              <Text
                style={[
                  style.title2Text,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {data.driverData.name}
              </Text>
            </View>
            <View style={style.textPostion}>
              <Text
                style={[
                  style.titleText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Driver Number")}:
              </Text>
              <Text
                style={[
                  style.title2Text,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {data.driverData.mobile}
              </Text>
            </View>
            <View style={style.textPostion}>
              <Text
                style={[
                  style.titleText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Driver Rating")}
              </Text>
              <View style={style.icon}>
                <Ionicons name="star-sharp" size={18} color="#ffa651" />
                <Ionicons name="star-sharp" size={18} color="#ffa651" />
                <Ionicons name="star-sharp" size={18} color="#ffa651" />
                <Ionicons name="star-sharp" size={18} color="#ffa651" />
                <Ionicons name="ios-star-outline" size={18} color="#ffa651" />
                <Text
                  style={[
                    style.title2Text,
                    { color: dark ? colors.text : colors.primary },
                  ]}
                >
                  (4.5)
                </Text>
              </View>
            </View>
            <View style={style.textPostion}>
              <Text
                style={[
                  style.titleText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Vehicle Number")}
              </Text>
              <Text
                style={[
                  style.title2Text,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {data.driverData?.numberPlate}
              </Text>
            </View>
            <View style={style.textPostion}>
              <Text
                style={[
                  style.titleText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Vehicle Model")}
              </Text>
              <Text
                style={[
                  style.title2Text,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {" "}
                {data.driverData?.model}
              </Text>
            </View>
            <View style={style.textPostion}>
              <Text
                style={[
                  style.titleText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Pickup Location")}
              </Text>
              <Text
                style={[
                  style.title2Text,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {data.s_address}
              </Text>
            </View>
            <View style={style.textPostion}>
              <Text
                style={[
                  style.titleText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Drop Location")}
              </Text>
              <Text
                style={[
                  style.title2Text,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {data.d_address}
              </Text>
            </View>
            <View style={style.textPostion}>
              <Text
                style={[
                  style.titleText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Arrival Time to pick")}
              </Text>
              <Text
                style={[
                  style.priceText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                5:00pm
              </Text>
            </View>
          </View>
          <View style={style.buttonPostion}>
            <View style={style.buttonOne}>
              <TouchableOpacity
                style={{
                  borderRadius: 5,
                  backgroundColor: "#E7E7E7",
                  paddingVertical: 12,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                // onPress={() => navigation.navigate("CusDrivercancel")}
                onPress={() => cancleDriveOrder()}
              >
                <Text
                  style={{
                    color: "#FF0000",
                    fontFamily: "Nunito700",
                    fontSize: 15,
                  }}
                >
                  {t("Cancel")}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={style.buttonTwo}>
              <TouchableOpacity
                style={{
                  borderRadius: 5,
                  backgroundColor: "#F6FA00",
                  paddingVertical: 12,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={() => makeCall(data.driverData.mobile)}
              >
                <Text
                  style={{
                    color: "black",
                    fontFamily: "Nunito700",
                    fontSize: 15,
                  }}
                >
                  {t("Call Driver")}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View>
          <TouchableOpacity
            style={style.lastcontainer}
            onPress={() => console.log("okk pressed")}
          >
            <Text
              style={{
                color: dark ? colors.text : "#3C3C3C",
                fontSize: 13,
                fontFamily: "Nunito600",
              }}
            >
              {t("Need any help regarding driver’s information")} ?
            </Text>
          </TouchableOpacity>
        </View>
        <View style={style.buttonOtp}>
          <Text
            style={[
              style.otpText,
              {
                color: dark ? colors.text : colors.primary,
                fontFamily: "Nunito500",
              },
            ]}
          >
            {t("OTP")}
          </Text>
          <TextInput
            style={[
              style.inputstyle,
              {
                color: dark ? colors.text : colors.primary,
                backgroundColor: dark ? colors.primary : "#D9D9D9",
                borderColor: dark ? "grey" : colors.text,
              },
            ]}
            keyboardType="numeric"
            maxLength={6}
            editable={false}
            value={`${otp}`}
            onChangeText={(prev) => setOtp(prev)}
          />
        </View>
      </ScrollView>
      <View>
        <RBSheet
          ref={sheetRef}
          enablePanDownToClose={true}
          height={380}
          openDuration={250}
          customStyles={{
            container: {
              // justifyContent: "center",
              backgroundColor: dark ? colors.primary : colors.text,
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
            },
          }}
        >
          <View style={{ padding: 12 }}>
            <View style={{ backgroundColor: "#00000", alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 20,
                  fontFamily: "Nunito500",
                  lineHeight: 40,
                  color: dark ? colors.text : colors.primary,
                }}
              >
                {" "}
                {t("Reason for Driver Cancel")}
              </Text>
            </View>

            <View style={{ marginTop: 5 }}>
              <SimpleLineIcons
                name="user"
                size={20}
                color={dark ? colors.text : colors.primary}
                style={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  zIndex: 99999,
                }}
              />
              <SelectDropdown
                buttonStyle={{
                  width: "100%",
                  borderRadius: 5,
                  borderWidth: 1,
                  borderColor: dark ? "grey" : "#D9D9D9",
                  height: windoHeight / 20,
                  backgroundColor: dark ? colors.primary : "#D9D9D9",
                }}
                rowTextStyle={{
                  color: dark ? "white" : "black"
                }}
                dropdownStyle={{
                  padding: 8,
                  backgroundColor: dark ? colors.primary : "#D9D9D9",
                  color: "white"
                }}
                renderDropdownIcon={iconbutton}
                dropdownIconPosition="right"
                data={cancelReason}
                onSelect={(selectedItem, index) => {
                  console.log(selectedItem, index);
                }}
                buttonTextAfterSelection={(selectedItem, index) => {
                  setSelectedCancelationReason(selectedItem.reason)
                  return selectedItem.reason;
                }}
                rowTextForSelection={(item, index) => {
                  return item.reason;
                }}
                defaultButtonText={t("Select reason to cancel driver")}
                buttonTextStyle={{
                  fontSize: 14,
                  fontFamily: "Raleway500",
                  textAlign: "left",
                  paddingLeft: 20,
                  color: dark ? colors.text : "#1E1E1E",
                }}
              ></SelectDropdown>
              {formErrors.selectedCancelationReason && (
                <View style={{}}>
                  <Text
                    style={{
                      color: "red",
                      marginTop: 5,
                    }}
                  >
                    {formErrors.selectedCancelationReason}
                  </Text>
                </View>
              )}
            </View>
            <View
              style={{
                borderRadius: 5,
                borderWidth: 1,
                borderColor: dark ? "grey" : "#D9D9D9",
                marginTop: 7,
              }}
            >
              <Entypo
                name="message"
                size={24}
                color={dark ? colors.text : "#E8E8E8"}
                style={{
                  position: "absolute",
                  top: 7,
                  left: 10,
                  zIndex: 999999,
                }}
              />
              <View>
                <TextInput
                  style={{
                    bordercolor: "black",
                    width: "100%",
                    height: 130,
                    backgroundColor: dark ? colors.primary : "#D9D9D9",
                    borderRadius: 5,
                    paddingTop: 8,
                    paddingLeft: 45,
                    textAlignVertical: "top",
                    color: dark ? colors.text : "#1E1E1E",
                    fontFamily: "Raleway500",
                  }}
                  multiline={true}
                  numberOfLines={6}
                  placeholder={t("Write your reason.....")}
                  onChangeText={(data) => setWrittenCancelationReason(data)}
                  value={writtenCancelationReason}
                  paddingLeft={35}
                  placeholderTextColor={dark ? "white" : "black"}
                />
                {formErrors.selectedCancelationReason && (
                  <View style={{}}>
                    <Text
                      style={{
                        color: "red",
                        marginTop: 5,
                      }}
                    >
                      {formErrors.selectedCancelationReason}
                    </Text>
                  </View>
                )}
              </View>
            </View>
            {/* <View> */}
            <TouchableOpacity
              style={{
                backgroundColor: "#F6FA00",
                borderRadius: 5,
                alignItems: "center",
                height: windoHeight / 18,
                marginTop: 10,
              }}
              onPress={() => submit()}
            >
              <Text
                style={{
                  alignSelf: "center",
                  padding: 10,
                  fontSize: 17,
                  fontFamily: "Nunito600",
                }}
              >
                {t("Confirm Cancellation")}
              </Text>
            </TouchableOpacity>
          </View>
        </RBSheet>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  master: {
    flex: 1,
    alignItems: "center",
  },
  container: {
    width: "98%",
    position: "relative",
    alignItems: "center",
    height: "65%",
    justifyContent: "center",
    borderRadius: 10,
    borderColor: "#DCDCDC",
    // borderWidth: 0.5,
    backgroundColor: "#F6F6F6",
    marginTop: "30%",
    paddingBottom: "5%",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    // elevation: 5,
  },
  ImageContainer: {
    position: "absolute",
    top: -55,
  },
  heroImage: {
    width: 130,
    height: 130,
    borderRadius: 100,
    borderColor: "#DCDCDC",
    borderWidth: 1,
  },
  textContainer: {
    width: "90%",
    height: "auto",
    marginBottom: "2%",
    marginTop: "15%",
  },
  textPostion: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  titleText: {
    fontFamily: "Nunito600",
    fontSize: 15,
  },
  title2Text: {
    fontSize: 13,
    fontFamily: "Nunito500",
  },
  priceText: {
    fontFamily: "Nunito500",
    fontSize: 14,
  },
  icon: {
    flexDirection: "row",
  },
  buttonPostion: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    marginBottom: "2%",
    marginTop: "1%",
  },
  buttonOne: {
    width: "45%",
    fontSize: 13,
    top: 15,
  },
  buttonTwo: {
    color: "#f194ff",
    width: "45%",
    top: 15,
  },
  paidImage: {
    width: 200,
    height: 130,
    opacity: 0.2,
    position: "absolute",
  },
  lastcontainer: {
    width: "100%",
    alignItems: "center",
    marginTop: "5%",
  },
  icon: {
    flexDirection: "row",
  },
  buttonOtp: {
    width: "100%",
    height: 100,
    flexDirection: "row",
    justifyContent: "center",
    marginTop: "10%",
  },
  inputstyle: {
    width: 150,
    height: 40,
    backgroundColor: "#D9D9D9",
    // borderWidth: 1,
    borderColor: "#BDBDBD",
    borderRadius: 5,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
  },
  otpText: {
    fontSize: 20,
    padding: 7,
    textAlign: "center",
  },
});

export default CusDriverDetails;
