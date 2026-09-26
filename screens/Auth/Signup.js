// Created By - sharad yadav //

import React, { useContext, useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  TextInput,
} from "react-native";
import Colors from "../../configs/colors";
import { Checkbox } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { userCreate } from "../../services/ApiServices";
import AppContext from "../../context/AppContext";
import Loader from "../../components/Loader";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { getApp } from "firebase/app";
import { getAuth, PhoneAuthProvider } from "firebase/auth";
import {
  replaceMobileNumber,
  replaceNumberFromString,
  writeData,
} from "../../utils/Utils";

export const isMobile = (no) => {
  let regx = /^\d{10}$/;
  return regx.test(no);
};

const mailRegex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const Signup = (props) => {
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const [Massage, setMassage] = useState(null);
  const recaptchaVerifier = useRef(null);

  const [isError, setIsError] = useState({
    name: false,
    phoneNumber: false,
    email: false,
    checked: false,
  });
  const [errorMessage, setErrorMessage] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    checked: "",
  });

  const context = useContext(AppContext);
  const { dark, colors, setMobNumber } = context;

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      setPhoneNumber(props.route?.params?.registerdNum ?? phoneNumber);
    });
    return unsubscribe;
  }, [navigation]);

  const app = getApp();
  const auth = getAuth(app);
  const firebaseConfig = app ? app.options : undefined;

  const Validation = () => {
    // console.log('va ----- ', /^[a-zA-Z]{2,40}( [a-zA-Z]{2,40})+$/.test(name));
    if (name === "" || undefined) {
      setIsError({ name: true });
      setErrorMessage({ name: "Enter your Name" });
      return false;
    }
    if (Number.isInteger(+name)) {
      setIsError({ name: true });
      setErrorMessage({ name: "Enter valid name" });
      return false;
    }
    // else if(!/^[a-zA-Z]{2,40}( [a-zA-Z]{2,40})+$/.test(name)){
    //   setIsError({ name: true });
    //   setErrorMessage({ name: "Enter proper name" });
    // }
    else if (name.length > 50) {
      setIsError({ name: true });
      setErrorMessage({ name: "Max name length should be 50" });
      return false;
    } else if (phoneNumber == "" || undefined) {
      setIsError({ phoneNumber: true });
      setErrorMessage({ phoneNumber: "Enter Mobile No." });
      return false;
    } else if (!/^\d{10}$/.test(phoneNumber)) {
      setIsError({ phoneNumber: true });
      setErrorMessage({ phoneNumber: "Mobile No. is not valid" });
      return false;
    } else if (email === "") {
      setIsError({ email: true });
      setErrorMessage({ email: "Enter your Email ID" });
      return false;
    } else if (!mailRegex.test(email)) {
      setIsError({ email: true });
      setErrorMessage({ email: "Enter a valid Email ID" });
      return false;
    } else if (!checked) {
      setIsError({ checked: true });
      setErrorMessage({ checked: "Accept Terms & Conditions" });
      return false;
    } else {
      return true;
    }
  };

  const GenerateOtp = async (token, data, userId, refresh_token) => {
    // setIsLoading(true);
    try {
      const phoneProvider = new PhoneAuthProvider(auth);
      await phoneProvider
        .verifyPhoneNumber(`+91${phoneNumber}`, recaptchaVerifier.current)
        .then((res) => {
          console.log("....res............", res);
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
          setIsLoading(false);
          setMassage(err.toString());
        });
      return;
    } catch (err) {
      // showMessage({ text: `Error: ${err.message}`, color: "red" });
      console.log("...........err..........fire.......", err);
      setIsLoading(false);
    }
    // console.log(token, verificationId);
  };

  const sendVerification = () => {
    setErrorMessage({});
    setIsError({});
    setMassage("");
    if (Validation()) {
      let obj = {
        fullname: name,
        mobile: `${phoneNumber}`,
        email: email,
        dial_code: "+91",
      };
      // console.log("this is register details---------------------------", obj);
      setIsLoading(true);
      userCreate(obj)
        .then(async (res) => {
          console.log("response after register1111111-----------------", res);
          if (res.status === true) {
            await writeData("customer_data", res?.data);
            GenerateOtp(
              res.access_token,
              res.data,
              res.data.id,
              res.refresh_token
            );
            setMobNumber(res.data.mobile);
            setChecked(false);
            setIsError({
              name: false,
              phoneNumber: false,
              email: false,
              checked: false,
            });
          } else {
            setIsLoading(false);
            if (res.errors) {
              console.log(res.errors?.email);              
                setIsError({
                  email: res.errors?.email ? true : false,
                  phoneNumber: res.errors?.mobile ? true : false,
                });
                setErrorMessage({
                  email: res.errors?.email ?? "",
                  phoneNumber: res.errors?.mobile ?? "",
                });              
            }
          }
        })
        .catch((err) => {
          console.log("something went wrong", err);
          setIsLoading(false);
        });
    }
  };

  const AlreadyCustomer = () => {
    console.log({ phoneNumber });
    navigation.navigate("MobileVerification", { mobile: phoneNumber });
    setIsError({
      name: false,
      phoneNumber: false,
      email: false,
      checked: false,
    });
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        { backgroundColor: dark ? colors.primary : colors.text },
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
      <ScrollView
        automaticallyAdjustKeyboardInsets={true}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <View>
            <Image
              resizeMode="contain"
              source={require("../../assets/register.png")}
              style={{ width: "100%", height: 200, marginTop: "24%" }}
            />
          </View>
          <Loader isLoading={isLoading} />
          <View style={{ alignItems: "center" }}>
            <Text
              style={{
                fontSize: 25,
                fontFamily: "Nunito700",
                color: dark ? colors.text : "black",
              }}
            >
              New Rider, Huh
            </Text>
          </View>
          <View style={{ alignItems: "center" }}>
            <Text
              style={{
                fontSize: 10,
                marginBottom: 10,
                fontFamily: "Nunito500",
                color: dark ? colors.text : "black",
              }}
            >
              Register with us for luxorious ride
            </Text>
          </View>

          <View style={{ marginTop: 10, alignItems: "center" }}>
            {/* <Text style={styles.buttonText}>Enter Mobile No. or Email Id</Text> */}
            <View style={{ width: "95%" }}>
              <Text
                style={[
                  styles.placeholderStyle,
                  {
                    color: dark ? colors.text : "black",
                    backgroundColor: dark ? colors.primary : colors.text,
                  },
                ]}
              >
                First Name
              </Text>
              <TextInput
                // placeholder="Enter mobile number"
                mode="outlined"
                outlineColor={Colors.darkgrey}
                activeOutlineColor={Colors.darkgrey}
                selectionColor={Colors.darkgrey}
                // keyboardType={"alpha"}
                value={name}
                onChangeText={(prev) => setName(replaceNumberFromString(prev))}
                style={{
                  fontSize: 16,
                  backgroundColor: dark ? colors.primary : colors.text,
                  width: "100%",
                  borderWidth: 1,
                  borderRightWidth: 0,
                  height: 50,
                  borderRadius: 5,
                  paddingLeft: 20,
                  borderColor: isError.name
                    ? "red"
                    : dark
                    ? colors.text
                    : "black",
                  color: dark ? colors.text : "black",
                }}
              />
            </View>
          </View>
          {isError.name ? (
            <View style={{ width: "100%", alignItems: "center" }}>
              <Text
                style={{
                  width: "94%",
                  height: "auto",
                  fontSize: 14,
                  color: "red",
                }}
              >
                {errorMessage.name}
              </Text>
            </View>
          ) : null}
          <View style={{ marginTop: 10, alignItems: "center" }}>
            {/* <Text style={styles.buttonText}>Enter Mobile No. or Email Id</Text> */}
            <View style={{ width: "95%" }}>
              <Text
                style={[
                  styles.placeholderStyle,
                  {
                    color: dark ? colors.text : "black",
                    backgroundColor: dark ? colors.primary : colors.text,
                  },
                ]}
              >
                Mobile No
              </Text>
              <TextInput
                // placeholder="Enter mobile number"
                mode="outlined"
                outlineColor={Colors.darkgrey}
                activeOutlineColor={Colors.darkgrey}
                selectionColor={Colors.darkgrey}
                keyboardType={"phone-pad"}
                maxLength={10}
                value={phoneNumber}
                onChangeText={(prev) =>
                  setPhoneNumber(replaceMobileNumber(prev))
                }
                style={{
                  fontSize: 16,
                  backgroundColor: dark ? colors.primary : colors.text,
                  width: "100%",
                  borderWidth: 1,
                  borderRightWidth: 0,
                  height: 50,
                  borderRadius: 5,
                  paddingLeft: 20,
                  borderColor: isError.phoneNumber
                    ? "red"
                    : dark
                    ? colors.text
                    : "black",
                  color: dark ? colors.text : "black",
                }}
              />
            </View>
          </View>
          {isError.phoneNumber ? (
            <View style={{ width: "100%", alignItems: "center" }}>
              <Text
                style={{
                  width: "94%",
                  height: "auto",
                  fontSize: 14,
                  color: "red",
                }}
              >
                {errorMessage.phoneNumber}
              </Text>
            </View>
          ) : null}
          <View style={{ marginTop: 10, alignItems: "center" }}>
            <View style={{ width: "95%" }}>
              <Text
                style={[
                  styles.placeholderStyle,
                  {
                    color: dark ? colors.text : "black",
                    backgroundColor: dark ? colors.primary : colors.text,
                  },
                ]}
              >
                Email ID
              </Text>
              <TextInput
                // placeholder="Enter mobile number"
                mode="outlined"
                outlineColor={Colors.darkgrey}
                activeOutlineColor={Colors.darkgrey}
                selectionColor={Colors.darkgrey}
                keyboardType={"email-address"}
                value={email}
                onChangeText={(prev) => setEmail(prev)}
                style={{
                  fontSize: 16,
                  backgroundColor: dark ? colors.primary : colors.text,
                  width: "100%",
                  borderWidth: 1,
                  borderRightWidth: 0,
                  height: 50,
                  borderRadius: 5,
                  paddingLeft: 20,
                  borderColor: isError.email
                    ? "red"
                    : dark
                    ? colors.text
                    : "black",
                  color: dark ? colors.text : "black",
                }}
              />
            </View>
          </View>
          {isError.email ? (
            <View style={{ width: "100%", alignItems: "center" }}>
              <Text
                style={{
                  width: "94%",
                  height: "auto",
                  fontSize: 14,
                  color: "red",
                }}
              >
                {errorMessage.email}
              </Text>
            </View>
          ) : null}
          <View
            style={{
              flexDirection: "row",
              width: "95%",
              // borderWidth:1,
              marginTop: "5%",
              alignItems:'center',
              // marginHorizontal: "3%",
              // justifyContent: "flex-start",
            }}
          >
            <View >
              <Checkbox
                onPress={() => setChecked(!checked)}
                status={checked ? "checked" : "unchecked"}
                color="#8A8A8A"
                // uncheckedColor="#D9D9D9"
                style={{
                  width: 22,
                  height: 22,
                  backgroundColor: "#D9D9D9",
                  top: 9,
                  marginRight: 8,
                }}
              />
            </View>
            <Text
              style={{
                width: "70%",
                fontSize: 13,
                fontFamily: "Nunito600",
                // marginTop: 6,
                lineHeight: 18,
                color: dark ? colors.text : "#8A8A8A",
              }}
            >
              I agree with{" "}
              <Text
                style={{ textDecorationLine: "underline" }}
                onPress={() => navigation.navigate("TermsandCondition")}
              >
                Terms and Conditions
              </Text>{" "}
              and Privacy policy
            </Text>
          </View>
          <View>
            {isError.checked ? (
              <View
                style={{
                  flexDirection: "row",
                  width: "95%",
                  justifyContent: "space-between",
                  marginHorizontal: "3%",
                  justifyContent: "flex-start",
                }}
              >
                <Text
                  style={{
                    width: "90%",
                    height: "auto",
                    fontSize: 14,
                    color: "red",
                  }}
                >
                  {errorMessage.checked}
                </Text>
              </View>
            ) : null}
          </View>
          <View style={{ alignItems: "center" }}>
            {Massage ? (
              <View style={{ width: "100%", alignItems: "center" }}>
                <Text
                  style={{
                    height: "auto",
                    fontSize: 14,
                    color: "red",
                  }}
                >
                  {Massage}
                </Text>
              </View>
            ) : null}
            <TouchableOpacity activeOpacity={0.7} style={styles.button}>
              <TouchableOpacity
                onPress={sendVerification}
                style={{ alignItems: "center" }}
              >
                <Text
                  style={[
                    styles.buttonText,
                    { color: "black", fontFamily: "Nunito600" },
                  ]}
                >
                  Register
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>

          <TouchableOpacity activeOpacity={1} onPress={() => AlreadyCustomer()}>
            <View style={{ marginTop: 10, alignItems: "center" }}>
              <Text
                style={{
                  color: dark ? colors.text : "#8A8A8A",
                  fontSize: 14,
                  marginTop: 5,
                  fontFamily: "Nunito700",
                }}
              >
                I'm already a customer
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ width: "100%", flexDirection: "row" }}>
          <View style={{ width: "30%" }}></View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  section: {
    padding: 5,
    paddingVertical: 0,
    flex: 1,
    justifyContent: "center",
    bottom: 30,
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
  placeholderStyle: {
    width: "100%",
    height: 18,
    zIndex: 1,
    top: 7.5,
    left: "16%",
    backgroundColor: "#FFFFFF",
    paddingLeft: 5,
    color: "#303030",
    fontFamily: "Nunito500",
    fontSize: 13,
  },
  flagImageStyle: {
    marginHorizontal: 5,
    height: 25,
    width: 25,
    //borderRadius: 25/2,
    resizeMode: "cover",
    alignItems: "center",
  },

  textInput: {
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 7,
    paddingTop: 5,
  },

  button: {
    width: "95%",
    marginTop: "7%",
    paddingVertical: 10,
    backgroundColor: "#F6FA00",
    borderRadius: 5,
    opacity: 0.7,
  },
  buttonText: {
    fontSize: 16,
    color: Colors.black,
    marginBottom: 5,
    marginLeft: 5,
  },
});
