// Created By - sharad yadav //

import React, { useContext, useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  TextInput,
} from "react-native";
import Colors from "../../configs/colors";
import { CustomerLogin } from "../../services/ApiServices";
import AppContext from "../../context/AppContext";
import { useNavigation } from "@react-navigation/native";
import {
  FirebaseRecaptchaVerifierModal,
} from "expo-firebase-recaptcha";
import { getApp } from "firebase/app";
import {
  getAuth,
  PhoneAuthProvider,
} from "firebase/auth";
import firebase from "../../configs/Firebase";
import { replaceMobileNumber, writeData } from "../../utils/Utils";
import Loader from "../../components/Loader";
import AsyncStorage from "@react-native-async-storage/async-storage";

const MobileVerification = (props) => {
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [verificationId, setVerificationId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const recaptchaVerifier = useRef(null);
  const navigation = useNavigation();

  const app = getApp();
  const auth = getAuth(app);
  const firebaseConfig = app ? app.options : undefined;

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      setPhoneNumber(props.route.params ? props.route.params.mobile : phoneNumber);
    });

    return unsubscribe;
  }, [navigation]);

  const onChangePhone = (text) => {
    if (text == "") {
      setIsError(false)
    }
    setPhoneNumber(replaceMobileNumber(text));
  };

  const Validation = () => {
    if (phoneNumber === "" || undefined) {
      setIsError(true);
      setErrorMessage("Mobile no. is required.");
      return false;
    } else if (!/^\d{10}$/.test(phoneNumber)) {
      setIsError(true);
      setErrorMessage("Mobile No. is not valid");
      return false;
    } else {
      return true;
    }
  };

  const GenerateOtp = async (token, data, userId, refresh_token) => {
    // The FirebaseRecaptchaVerifierModal ref implements the
    // FirebaseAuthApplicationVerifier interface and can be
    // passed directly to `verifyPhoneNumber`.
    try {
      const phoneProvider = new PhoneAuthProvider(auth);
      await phoneProvider
        .verifyPhoneNumber(`+91${phoneNumber}`, recaptchaVerifier.current)
        .then((res) => {
          // console.log("....res............", res);
          navigation.navigate("OtpVerification", {
            verifyOtp: res,
            mobile: `+91${phoneNumber}`,
            access_token: token,
            refresh_token: refresh_token,
            user_data: data,
            user_id: userId,
          });
          setIsLoading(false);
          setPhoneNumber("");
          setIsError(false);

        })
        .catch((err) => {
          console.log(".err....", typeof err);
          setIsLoading(false);
          setIsError(true);
          setErrorMessage(err.toString());
        });
      return;
    } catch (err) {
      // showMessage({ text: `Error: ${err.message}`, color: "red" });
      console.log("...........err..........fire.......", err);
      setIsLoading(false);
    }
    // console.log(token, verificationId);
  };

  const sendVerification = async() => {
    await AsyncStorage.removeItem("dest_address")
    await AsyncStorage.removeItem("bid_price")
    setErrorMessage(null);
    setIsError(false);
    if (Validation()) {
      let obj = {
        mobile: `${phoneNumber}`,
      };
      //  console.log("login number----------------", obj);
      setIsLoading(true);
      CustomerLogin(obj)
        .then(async (res) => {
          console.log('----------- log res ', res);
          if (res.status === true) {
            await writeData("customer_data", res?.data)
            GenerateOtp(
              res.access_token,
              res.data,
              res.data.id,
              res.refresh_token
            );
            setPhoneNumber("");
            setIsError(false);
          } else {
            setIsLoading(false);
            setIsError(true);
            if(res?.messages?.mobile)
              setErrorMessage(res?.messages?.mobile);
            else
              setErrorMessage(res?.message);
          }
        })
        .catch((err) => {
          setIsLoading(false);
          console.log("Something Went Wrong", err);
        });
    }
  };

  const IamNewCustomer = () => {
    navigation.navigate("Signup", { registerdNum: phoneNumber });
    setIsError(false);
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        {
          backgroundColor: dark ? colors.primary : colors.text,
        },
      ]}
    >
      <StatusBar
        animated={true}
        backgroundColor={dark ? colors.primary : Colors.white}
        barStyle={dark ? "light-content" : "dark-content"}
      />
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebaseConfig}
      // attemptInvisibleVerification={true}
      />
      <ScrollView automaticallyAdjustKeyboardInsets={true}>
        <View style={[styles.section]}>
          <View style={{ marginBottom: 10, padding: 20 }}>
            <Image
              source={require("../../assets/cab.png")}
              style={{ width: "100%", height: 200 }}
            />
          </View>
          <Loader isLoading={isLoading} />
          <View style={{ alignItems: "center" }}>
            <Text
              style={{
                fontSize: 25,
                marginBottom: 10,
                lineHeight: 58,
                fontFamily: "Nunito500",
                color: dark ? colors.text : "black",
              }}
            >
              Login to your account
            </Text>
          </View>

          <View
            style={{
              width: "100%",
              alignItems: "center",
              marginBottom: 30,
            }}
          >
            <Text
              style={[
                styles.placeholderStyle,
                {
                  fontFamily: "Nunito500",
                  backgroundColor: dark ? colors.primary : colors.text,
                  color: dark ? colors.text : "black",
                },
              ]}
            >
              Mobile No.
            </Text>
            <TextInput
              // placeholder="Enter mobile number"
              mode="outlined"
              outlineColor={Colors.darkgrey}
              activeOutlineColor={Colors.darkgrey}
              selectionColor={Colors.darkgrey}
              keyboardType={"numeric"}
              maxLength={10}
              value={phoneNumber}
              onChangeText={onChangePhone}
              style={{
                fontSize: 20,
                backgroundColor: dark ? colors.primary : colors.text,
                width: "90%",
                borderWidth: 1,
                borderColor: isError ? "red" : dark ? colors.text : "black",
                borderRightWidth: 0,
                height: 50,
                borderRadius: 5,
                color: dark ? colors.text : "black",
                paddingLeft: 10
              }}
            />
          </View>

          {isError ? (
            <View
              style={{ width: "100%", alignItems: "center", marginTop: -30 }}
            >
              <Text
                style={{
                  width: "90%",
                  height: "auto",
                  fontSize: 14,
                  color: "red",
                }}
              >
                {errorMessage}
              </Text>
            </View>
          ) : null}

          <View style={{ alignItems: "center" }}>
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.button}
              onPress={() => sendVerification()}
            >
              <View style={{ alignItems: "center" }}>
                <Text
                  style={[
                    styles.buttonText,
                    { color: "#303030", fontFamily: "Nunito600" },
                  ]}
                >
                  Login
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity activeOpacity={1} onPress={() => IamNewCustomer()}>
            <View style={{ marginTop: 40, alignItems: "center" }}>
              <Text
                style={{
                  color: dark ? colors.text : "grey",
                  fontSize: 14,
                  marginTop: 10,
                  fontFamily: "Raleway700",
                }}
              >
                I'm a new customer
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ width: "100%", flexDirection: "row" }}>
          <View style={{ width: "30%" }}></View>
          {/* <View style={{ width: "70%" }}>
              <Image
                source={require("../../assets/bottom.png")}
                style={{ width: "100%", height: 150 }}
              />
            </View> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default MobileVerification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  section: {
    padding: 5,
    flex: 1,
    justifyContent: "center",
    marginTop: 70,
  },
  heading: {
    fontSize: 36,
    color: Colors.white,
    textAlign: "center",
  },
  inputContainer: {
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    //paddingVertical: 10,
    borderRadius: 5,
    paddingHorizontal: 5,
    marginVertical: 10,
    paddingVertical: 5,
    width: "100%",
  },
  flagImageStyle: {
    marginHorizontal: 5,
    height: 25,
    width: 25,
    //borderRadius: 25/2,
    resizeMode: "cover",
    alignItems: "center",
  },
  placeholderStyle: {
    width: "100%",
    height: 18,
    zIndex: 1,
    top: 7.5,
    left: "20%",
    backgroundColor: "#FFFFFF",
    paddingLeft: 5,
    color: "#303030",
    fontSize: 13,
  },
  textInput: {
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 7,
    paddingTop: 5,
  },
  button: {
    width: "90%",
    marginTop: 20,
    paddingVertical: 10,
    backgroundColor: "#F6FA00",
    borderRadius: 5,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 17,
    color: Colors.black,
    marginBottom: 5,
    marginLeft: 5,
  },
});
