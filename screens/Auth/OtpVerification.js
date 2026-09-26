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
import { useNavigation } from "@react-navigation/native";
import AppContext from "../../context/AppContext";
import { initializeApp, getApp } from "firebase/app";
import {
  getAuth,
  PhoneAuthProvider,
  signInWithCredential,
} from "firebase/auth";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import Loader from "../../components/Loader";
import { writeData } from "../../utils/Utils";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

const otpRegex = /^[0-9]{6}$/;

const OtpVerification = (props) => {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const [otp, setOtp] = useState("");
  const [isError, setIsError] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [timer, setTimer] = useState(30);
  const [phoneNumber, setPhoneNumber] = useState("");
  // const [accessToken, setAccessToken] = useState("");
  // const [userData, setUserData] = useState("");
  // const [userId, setUserId] = useState(null)
  // const [refreshToken, setRefreshToken] = useState(
  //   props.route?.params?.refToken
  // );
  const Ref = useRef(null);
  const [verifyOtp, setVerifyOtp] = useState("");
  const [resendStatus, setresendStatus] = useState(false);
  const recaptchaVerifier = useRef(null);
  const context = useContext(AppContext);
  const { dark, colors, setUserData } = context;

  const app = getApp();
  const auth = getAuth(app);
  const firebaseConfig = app ? app.options : undefined;

  useEffect(() => {
    // console.log("fkuyuuuuuuuuuu", props.route?.params?.mobile);
    setPhoneNumber(props.route?.params?.mobile);
    setVerifyOtp(props.route?.params?.verifyOtp);
    // setAccessToken(props.route?.params?.access_token);
    // setUserData(props.route?.params?.user_data);
    // setUserId(props.route?.params?.user_id)
    clearTimer(getDeadTime(30));
  }, []);

  useEffect(() => {
    if(timer == '00'){
      setresendStatus(true)
    }
  }, [timer]);

  const Validation = () => {
    if (otp === "") {
      setIsError(true);
      setErrorMessage("Please Enter your OTP");
      return false;
    } else if (otp.trim().length < 6) {
      setIsError(true);
      setErrorMessage("Enter 6 digit code");
      return false;
    } else if (!/^[0-9]{6}$/.test(otp)) {
      setIsError(true);
      setErrorMessage("Invalid OTP code");
      return false;
    } else {
      return true;
    }
  };

  const onChangeOtp = (text) => {
    setOtp(text);
  };

  const OtpVerify = async () => {
    // console.log('..........pressed...........', verifyOtp);
    setLoading(true);
    try {
      const credential = PhoneAuthProvider.credential(verifyOtp, otp);
      await signInWithCredential(auth, credential);
      writeData("user_token", props.route?.params?.access_token);
      writeData("userData", props.route?.params?.user_data);
      writeData("user_id", props.route?.params?.user_id);
      writeData("refresh_token", props.route?.params?.refresh_token);
      setUserData(props.route?.params?.user_data);
      context.setToken(props.route?.params?.access_token)
      // alert("Login Successful 👍");
      // navigation.navigate("Home");
    } catch (err) {
      setIsError(true);
      setErrorMessage("Enter a valid OTP");
      setOtp("");
      console.log("..........err...........", err);
    }
    setLoading(false);
  };

  const AgainGenerateOtp = async () => {
    try {
      const phoneProvider = new PhoneAuthProvider(auth);
      await phoneProvider
        .verifyPhoneNumber(phoneNumber, recaptchaVerifier.current)
        .then((res) => {
          // console.log("....res............", res);
          // alert("OTP has been sent again");
          setVerifyOtp(res);
        })
        .catch((err) => {
          console.log(".err....", err);
        })
        .finally(() => {
          setLoading(false);
        });
      return;
    } catch (err) {
      console.log("...........err..........fire.......", err);
      setLoading(false);
    }
  };

  const sendVerification = () => {
    if (Validation()) {
      OtpVerify();
      setIsError(false);
    }
  };

  const clearTimer = (e) => {
    // setTimer("30"); // this is to set the timer starting point
    if (Ref.current) clearInterval(Ref.current);
    const id = setInterval(() => {
      startTimer(e);
    }, 1000);
    // console.log("id..............",id);
    Ref.current = id;
  };

  const getDeadTime = (e) => {
    let deadline = new Date();
    deadline.setSeconds(deadline.getSeconds() + e);
    return deadline;
  };

  const startTimer = (e) => {
    let { total, seconds } = getTimeRemaining(e);
    if (total >= 0) {
      setTimer(seconds > 9 ? seconds : "0" + seconds);
    }
  };

  const getTimeRemaining = (e) => {
    const total = Date.parse(e) - Date.parse(new Date());
    const seconds = Math.floor((total / 1000) % 60);
    return {
      total,
      seconds,
    };
  };

  const handleResendOtpTimer = () => {
    setresendStatus(false)
    setTimer(60)
    clearTimer(getDeadTime(60));
    AgainGenerateOtp();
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
        // attemptInvisibleVerification
      />
      <ScrollView automaticallyAdjustKeyboardInsets={true}>
        <View style={{ width: windowwidth, height: 100 }}></View>
        <View style={styles.section}>
          <View style={{ marginBottom: 10 }}>
            <Image
              source={require("../../assets/otp.png")}
              style={{ width: "100%", height: 200 }}
            />
          </View>
          <Loader isLoading={loading} />
          <View style={{ alignItems: "center" }}>
            <Text
              style={{
                fontSize: 26,
                marginBottom: 5,
                fontFamily: "Nunito700",
                color: dark ? colors.text : "black",
              }}
            >
              OTP Verification
            </Text>
          </View>
          <View style={{ alignItems: "center" }}>
            <Text
              style={{
                fontSize: 10,
                marginBottom: 15,
                fontFamily: "Nunito500",
                color: dark ? colors.text : "black",
              }}
            >
              6 digits code has been sent to your number. 
            </Text>
          </View>

          <View style={{ marginTop: 10, height: 150, marginBottom: 15 }}>
            <View style={styles.textInput}>
              <View style={{ width: "100%" }}>
                <Text
                  style={[
                    styles.placeholderStyle,
                    {
                      backgroundColor: dark ? colors.primary : colors.text,
                      color: dark ? colors.text : "black",
                    },
                  ]}
                >
                  Enter 6 digits code
                </Text>
                <TextInput
                  mode="outlined"
                  outlineColor={Colors.inputlabel}
                  activeOutlineColor={Colors.inputlabel}
                  selectionColor={Colors.inputlabel}
                  keyboardType={"numeric"}
                  value={otp}
                  maxLength={6}
                  onChangeText={onChangeOtp}
                  style={{
                    // backgroundColor: "red",
                    width: "100%",
                    borderWidth: 1,
                    fontSize: 20,
                    borderRightWidth: 0,
                    height: 50,
                    borderRadius: 5,
                    paddingLeft: 20,
                    borderColor: isError ? "red" : dark ? colors.text : "black",
                    color: dark ? colors.text : colors.primary,
                  }}
                />
              </View>
            </View>
            {isError ? (
              <View style={{ width: "100%", alignItems: "center" }}>
                <Text
                  style={{
                    width: "98%",
                    height: "auto",
                    fontSize: 14,
                    color: "red",
                  }}
                >
                  {errorMessage}
                </Text>
              </View>
            ) : null}
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.button}
            onPress={sendVerification}
          >
            <View style={{ alignItems: "center" }}>
              <Text
                style={[
                  styles.buttonText,
                  { color: "black", fontFamily: "Nunito600" },
                ]}
              >
                Submit
              </Text>
            </View>
          </TouchableOpacity>

          <View
            style={{
              marginTop: 10,
              alignItems: "center",
              bottom: 80,
              flexDirection: "row",
              justifyContent: "space-between",
              paddingLeft: 5,
              paddingRight: 5,
            }}
          >
            <TouchableOpacity
              onPress={() => navigation.navigate("MobileVerification")}
            >
              <Text
                style={{
                  color: dark ? colors.text : "black",
                  fontFamily: "Nunito600",
                  fontSize: 13,
                  marginTop: 5,
                }}
              >
                I want to change my number
              </Text>
            </TouchableOpacity>
            {resendStatus ? (
              <TouchableOpacity onPress={handleResendOtpTimer}>
                <Text
                  style={{
                    color: dark ? colors.text : "black",
                    fontFamily: "Nunito600",
                    fontSize: 13,
                    fontWeight:'bold',
                    marginTop: 5,
                  }}
                >
                  Resend OTP
                </Text>
              </TouchableOpacity>
            ) : (
                <Text
                  style={{
                    color: dark ? colors.text : "black",
                    fontFamily: "Nunito600",
                    fontSize: 13,
                    marginTop: 5,
                  }}
                >
                  Resend OTP <Text style={{ color: "red" }}>{timer}s</Text>
                </Text>
            )}
          </View>
        </View>

        <View
          style={{
            width: "100%",
            flexDirection: "row",
          }}
        >
          <View style={{ width: "30%" }}></View>
          <View style={{ width: "70%" }}>
            {/* <Image
							source={require("../../../assets/white.png")}
							style={{ width: "100%", height: 150 }}
						/> */}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default OtpVerification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  section: {
    padding: 20,
    // flex: 1,
    justifyContent: "center",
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
    left: "16%",
    backgroundColor: "#FFFFFF",
    paddingLeft: 5,
    color: "#303030",
    fontFamily: "Nunito500",
    fontSize: 13,
  },
  textInput: {
    alignItems: "center",
  },
  button: {
    marginTop: 20,
    paddingVertical: 10,
    backgroundColor: Colors.yellow,
    borderRadius: 5,
    bottom: 80,
    marginBottom: 15,
  },
  buttonText: {
    fontSize: 16,
    color: Colors.black,
    marginBottom: 5,
    marginLeft: 5,
    fontWeight: "600",
    fontStyle: "normal",
  },
});
