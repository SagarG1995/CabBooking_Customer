import React, { useContext, useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Modal,
  Alert,
  Pressable,
  TextInput,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ToastAndroid,
} from "react-native";
import { SimpleLineIcons } from "@expo/vector-icons";
import { Select, CheckIcon, TextArea, CloseIcon } from "native-base";
import { Feather } from "@expo/vector-icons";
import {
  AntDesign,
  FontAwesome5,
  Fontisto,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import Colors from "../configs/colors";
import Header from "../components/Header";

import colors from "../configs/colors";
import { useNavigation } from "@react-navigation/native";
import { Dropdown } from "react-native-element-dropdown";
import AppContext from "../context/AppContext";
import { AddCustomerComplain, CustomerComplain } from "../services/ApiServices";
import { capitalize, readData } from "../utils/Utils";
import { useTranslation } from "react-i18next";
import Loader from "../components/Loader";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

const CusSafety = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const [isFocus, setIsFocus] = useState(false);
  const [selectValue, setSelectValue] = useState(null);
  const [reason, setReason] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [inputMsg, setInputMsg] = useState(null);
  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(null)
  const { t } = useTranslation();

  const NAV_LINK_DATA = [
    {
      id: "1",
      text: "Call Police Now",
      icon: (
        <MaterialCommunityIcons
          name="police-badge"
          size={24}
          color={dark ? colors.text : colors.primary}
        />
      ),
      screen: "PrivacyPolicy",
    },
    {
      id: "2",
      text: "Call Support",
      icon: (
        <MaterialIcons
          name="support-agent"
          size={24}
          color={dark ? colors.text : colors.primary}
        />
      ),
      screen: "AboutUs",
    },
    {
      id: "3",
      text: "Call Ambulance",
      icon: (
        <FontAwesome5
          name="ambulance"
          size={24}
          color={dark ? colors.text : colors.primary}
        />
      ),
      screen: "ContactUs",
    },
    {
      id: "4",
      text: "Share my live location with my family",
      icon: (
        <Ionicons
          name="globe-outline"
          size={24}
          color={dark ? colors.text : colors.primary}
        />
      ),
      screen: "LanguageSettings",
    },
  ];

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      getTokenfromAssyncStorage();
    });
    return unsubscribe;
  }, [navigation]);

  const getTokenfromAssyncStorage = async () => {
    await readData("user_token")
      .then((response) => {
        console.log('getTokenfromAssyncStorage------------ ', response);
        setToken(response);
        GetComplainReason(response);
      })
      .catch((error) => console.log(error));
  };

  const GetComplainReason = (token) => {
    console.log('GetComplainReason --------- ', token);
    CustomerComplain(token)
      .then((res) => {
        console.log("ressssssssssss---------------------->>>>>>>>>>", res);
        if (res.status === true) {
          let reasonData = res.data.map((item) => {
            return {
              value: item.id,
              label: capitalize(item.reason),
            };
          });
          setReason(reasonData);
        }
      })
      .catch((err) => {
        console.log("errrrr........fnfnf.......", err);
      });
  };

  const submitYourComplain = () => {
   
    if (selectValue !== null && inputMsg !== null && inputMsg !== "") {
      setModalVisible(false);
      let obj = {
        user_id: context.userData.id,
        subject: selectValue?.label,
        message: inputMsg,
      };
      console.log("tokkken..........", obj);
      setLoading(true);
      AddCustomerComplain(obj, token)
        .then((res) => {
          console.log('submitYourComplain -------------- ', res);
          if (res.status) {
            ToastAndroid.showWithGravityAndOffset(
              res.message,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50
            );
            setInputMsg("");
            setSelectValue(null);
            setIsError(null)
          }else{
            ToastAndroid.showWithGravityAndOffset(
              res.message,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50
            );
            setInputMsg("");
            setSelectValue(null);
            setIsError(null)
          }
        })
        .catch((err) => {
          console.log("errrrrrr", err);
          ToastAndroid.showWithGravityAndOffset(
            "Something went wrong, Try again later!!",
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50
          );
        })
        .finally(() => {
          setLoading(false);
          setInputMsg("");
            setSelectValue(null);
          setIsError(null)
          
        });
    } else {
      if(selectValue === null){
        setMessage("Please choose a reason.")
        setIsError({
          selectValue: true
        })
        return
      }
      if(inputMsg === null || inputMsg ==""){
        setMessage("Please provide the details of your complain")
        setIsError({
          inputMsg: true
        })
      }
    }
  };

  return (
    <View
      style={[
        styles.mastercontainer,
        { backgroundColor: dark ? colors.primary : colors.text },
      ]}
    >
      <Header leftIconName="menu-outline" />
      <View style={[styles.container, { borderBottomWidth: dark ? 0 : 1 }]}>
        <Text
          style={[
            styles.headerText,
            { color: dark ? colors.text : colors.primary },
          ]}
        >
          {t("For your safety do any of the following action")}
        </Text>
      </View>
      <FlatList
        data={NAV_LINK_DATA}
        renderItem={({ item }) => (
          <TouchableOpacity
            // onPress={() => navigation.navigate(item.screen)}
            style={[
              styles.navLinkItem,
              {
                borderBottomWidth: dark ? 0 : 1,
                backgroundColor: dark ? colors.primary : colors.text,
              },
            ]}
          >
            <View
              style={{
                width: "100%",
                flexDirection: "row",
                height: 50,
                marginTop: 26,
                alignSelf: "center",
              }}
            >
              <View style={styles.navLinkLogo}>{item.icon}</View>
              <Text
                style={[
                  styles.navLinkText,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t(item.text)}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        style={styles.navLinkList}
      />
      <Loader isLoading={loading} />
      <View
        style={{
          marginTop: "5%",
          alignItems: "center",
          bottom: 10,
          width: "95%",
          marginHorizontal: 10,
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: Colors.primary,
            paddingVertical: 15,
            alignItems: "center",
            justifyContent: "center",
            width: "96%",
            borderRadius: 4,
            bottom: 10,
          }}
          onPress={() => { setModalVisible(true); setMessage(null); setIsError(null) }}
        >
          <Text style={{ color: "black", fontWeight: "bold" }}>
            {t("Complain")}
          </Text>
        </TouchableOpacity>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}
        >
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              backgroundColor: "rgba(0,0,0,.8)",
            }}
          >
            <View
              style={{
                height: message ? 280 : 250,
                width: 340,
                backgroundColor: dark ? colors.primary : "#D9D9D9",
                alignSelf: "center",
                borderRadius: 15,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  height: 38,
                  width: 340,
                  backgroundColor: dark ? colors.primary : colors.text,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    marginTop: 4,
                    fontSize: 18,
                    fontWeight: "600",
                    marginLeft: 12,
                    color: dark ? colors.text : "black",
                  }}
                >
                  {t("Your Complain")}
                </Text>
                <Pressable onPress={() => setModalVisible(!modalVisible)}>
                  <View
                    style={{
                      alignSelf: "flex-end",
                      marginRight: 12,
                    }}
                  >
                    <CloseIcon
                      size={10}
                      color={dark ? colors.text : "black"}
                      style={{ height: 20, width: 20, marginTop: 7 }}
                    />
                  </View>
                </Pressable>
              </View>

              <View
                style={{
                  backgroundColor: dark ? colors.primary : colors.text,
                  paddingLeft: 1,
                  width: "94%",
                  height: 50,
                  alignSelf: "center",
                  borderRadius: 10,
                  // borderWidth: 1,
                  // borderColor: dark ? colors.text : "black",
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 10,
                  paddingTop: 18,
                }}
              >
                <View
                  style={{
                    width: "100%",
                    marginBottom: "5%",
                    borderRadius: 8,
                  }}
                >
                  {/* {renderLabel()} */}
                  <Dropdown
                    style={[
                      styles.dropdown1,
                      {
                        borderColor: "#C8C8C8",
                        backgroundColor: dark ? colors.primary : "white",
                      },
                    ]}
                    placeholderStyle={[
                      styles.placeholderStyle,
                      {
                        color: dark ? colors.text : "#2B2B2B",
                        paddingLeft: 10,
                      },
                    ]}
                    selectedTextStyle={[
                      styles.selectedTextStyle,
                      {
                        color: dark ? colors.text : "#2B2B2B",
                        paddingLeft: 10,
                      },
                    ]}
                    iconStyle={[
                      styles.iconStyle,
                      { color: dark ? colors.text : "grey" },
                    ]}
                    data={reason}
                    // search
                    containerStyle={{
                      backgroundColor: dark ? colors.primary : colors.text,
                      borderWidth: dark ? 0 : 1,
                    }}
                    itemTextStyle={{ color: dark ? colors.text : "black" }}
                    activeColor={false}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    placeholder={t("Reason for Complain")}
                    searchPlaceholder="Search..."
                    value={selectValue}
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={(item) => {
                      setSelectValue(item);
                      setIsFocus(false);
                    }}
                    renderLeftIcon={() => (
                      <AntDesign
                        name="infocirlceo"
                        size={22}
                        color={dark ? colors.text : "grey"}
                      />
                    )}
                  />
                </View>
              </View>
              {isError && isError?.selectValue ? (
                <View style={{ width: "100%", alignItems: "center", }}>
                  <Text
                    style={{
                      width: "93%",
                      height: "auto",
                      fontSize: 14,
                      color: "red",
                    }}
                  >
                    {message}
                  </Text>
                </View>
              ) : null}

              <View>
                <View>
                  <View>
                    <TextArea
                      paddingLeft={10}
                      position="relative"
                      borderWidth={dark ? 1 : 0}
                      borderColor={"trueGray.700"}
                      h="20"
                      placeholder={t("Enter Your Message")}
                      w="94%"
                      maxW="340"
                      alignSelf="center"
                      borderRadius={10}
                      bgColor={dark ? colors.primary : colors.text}
                      mt={3}
                      style={{
                        flex: 1,
                        color: dark ? "white" : "grey",
                        fontSize: 15,
                      }}
                      placeholderTextColor={dark ? "white" : "grey"}
                      value={inputMsg}
                      onChangeText={(e) => setInputMsg(e)}
                    />
                    <Feather
                      style={{
                        position: "absolute",
                        top: 20,
                        left: 20,
                      }}
                      name="message-square"
                      size={24}
                      color={dark ? "white" : "grey"}
                    />
                  </View>
                </View>
              </View>
              {isError && isError?.inputMsg ? (
                <View style={{ width: "100%", alignItems: "center" }}>
                  <Text
                    style={{
                      width: "93%",
                      height: "auto",
                      fontSize: 14,
                      color: "red",
                    }}
                  >
                    {message}
                  </Text>
                </View>
              ) : null}

              <View>
                <Pressable
                  style={{
                    width: 320,
                    height: 40,
                    backgroundColor: "#F6FA00",
                    alignSelf: "center",
                    justifyContent: 'center',
                    borderRadius: 10,
                    marginTop: 10,
                  }}
                  onPress={submitYourComplain}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      fontSize: 18,
                      fontWeight: "500",
                    }}
                  >
                    {t("Submit")}
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};
export default CusSafety;

const styles = StyleSheet.create({
  mastercontainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    width: "100%",
    height: 70,
    borderBottomWidth: 1,
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    borderColor: "#E3E3E3",
    paddingBottom: 25,
  },
  headerText: {
    fontWeight: "700",
    fontSize: 20,
    lineHeight: 23,
    width: "80%",
    height: 100,
    textAlign: "center",
    top: 20,
  },
  navLinkItem: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    borderBottomWidth: 1,
    borderColor: Colors.lightGrey,
  },
  navLinkLogo: {
    resizeMode: "contain",
    marginLeft: 8,
  },
  navLinkText: {
    marginHorizontal: 6,
    fontSize: 18,
    color: "#000000",
  },
  dropdown1: {
    height: 40,
    borderColor: "gray",
    // borderWidth: 0.5,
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
    width: 20,
    height: 25,
  },
});
