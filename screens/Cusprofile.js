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
import React, { useContext, useEffect } from "react";
import moment from "moment/moment";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import {
  FontAwesome,
  Ionicons,
  Fontisto,
  FontAwesome5,
} from "@expo/vector-icons";
import { Dropdown } from "react-native-element-dropdown";
import Colors from "../configs/colors";
import { useState } from "react";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../context/AppContext";
import { ProfilePictureUpdate, ProfileUpdate } from "../services/ApiServices";
import * as ImagePicker from "expo-image-picker";
import {
  clearUserData,
  getFileData,
  readData,
  replaceNumberFromString,
  writeData,
} from "../utils/Utils";
import Loader from "../components/Loader";
import { useTranslation } from "react-i18next";
import Configs from "../configs/Configs";
import colors from "../configs/colors";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";

const data = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Others", label: "Others" },
];
const data1 = [
  { value: "Delhi", label: "Delhi" },
  { value: "Mumbai", label: "Mumbai" },
  { value: "Kolkata", label: "Kolkata" },
];

const selectedDate = "";

const mailRegex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const Cusprofile = (props) => {
  const navigation = useNavigation();
  const [imageData, setImageData] = useState(null);
  const [image, setImage] = useState(null);
  const [gender, setGender] = useState(null);
  const [name, setName] = useState(null);
  const [number, setNumber] = useState(null);
  const [email, setEmail] = useState(null);
  const [address, setAddress] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [showFocus, setShowFocus] = useState(false);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");
  const [userId, setUserId] = useState("");
  const [successMessage, setsuccessMessage] = useState("");
  const [message, setmessage] = useState("");

  const context = useContext(AppContext);
  const { dark, userData, setUserData, unsetUserData } = context;
  const { t } = useTranslation();

  const [isError, setIsError] = useState({
    name: false,
    number: false,
    email: false,
    value: false,
    location: false,
  });
  const [errorMessage, setErrorMessage] = useState({
    name: "",
    number: "",
    email: "",
    value: "",
    location: "",
  });

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", async () => {
      accessTokenByAsyncStorage();
      accessUserIdByAsyncStorage();
      getProfileDetails();
      setImageData(null);
      setsuccessMessage("");
    });
    return unsubscribe;
  }, [navigation, userData]);
  // console.log("this is profile data", userData,userId, token);

  const accessTokenByAsyncStorage = () => {
    setLoading(true);
    readData("user_token")
      .then((response) => {
        // console.log("response access token----", response);
        setToken(response);
      })
      .catch((error) => console.log(error))
      .finally(() => {
        setLoading(false);
      });
  };

  const accessUserIdByAsyncStorage = () => {
    setLoading(true);
    readData("user_id")
      .then((response) => {
        // console.log("response user-id----", response);
        setUserId(response);
      })
      .catch((error) => console.log(error))
      .finally(() => {
        setLoading(false);
      });
  };

  const getProfileDetails = async () => {
    console.log("userData-----", userData);
    let customer_data = await readData("customer_data");

    if (customer_data) {
      setName(customer_data.fullname ?? "");
      setEmail(customer_data.email);
      setGender(customer_data.gender);
      setNumber(customer_data.mobile);
      setDate(
        customer_data.dob != null ? moment(customer_data.dob, "YYYY-MM-DD") : ""
      );
      setImage(Configs.BASE_URL + customer_data.picture);
    }
  };

  const LogOut_To_User = () => {
    clearUserData("userData");
    unsetUserData();
    clearUserData("user_token");
    clearUserData("user_id");
    clearUserData("refresh_token");
    clearUserData("dest_address")
    clearUserData("pickup_address")
    clearUserData("pickup_lat")
    clearUserData("pickup_lng")
    clearUserData("dest_lat")
    clearUserData("dest_lng")
  };

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    // console.log("result is here.....................", result);
    if (result.canceled === false) {
      setImageData(getFileData(result));
      updateUserImage(getFileData(result));
    }
  };

  const showDatePicker = () => {
    setDatePickerVisibility(!isDatePickerVisible);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(!isDatePickerVisible);
  };

  const handleConfirm = (date) => {
    setDate(date);
    // console.warn("A picked up date: ", date);
    setDatePickerVisibility(!isDatePickerVisible);
  };

  const Validation = () => {
    if (name.trim() == 0) {
      setIsError({ name: true });
      setErrorMessage({ name: "Enter your Full Name" });
      return false;
    } else if (!date) {
      setIsError({ date: true });
      setErrorMessage({ date: "Select DOB" });
      return false;
    } else if (
      moment(date).format("DD-MM-yyyy") >
      moment(new Date()).format("DD-MM-yyyy")
    ) {
      setIsError({ date: true });
      setErrorMessage({ date: "Select valid DOB" });
      return false;
    } else if (gender == null) {
      setIsError({ value: true });
      setErrorMessage({ value: "Select Gender" });
      return false;
    } else if (number == null) {
      setIsError({ number: true });
      setErrorMessage({ number: "Enter Phone number " });
      return false;
    } else if (number?.trim().length < 10) {
      setIsError({ number: true });
      setErrorMessage({ number: "Phone number should be 10 digit" });
      return false;
    } else if (email == null) {
      setIsError({ email: true });
      setErrorMessage({ email: "Enter your email" });
      return false;
    } else if (!mailRegex.test(email)) {
      setIsError({ email: true });
      setErrorMessage({ email: "Enter a valid email Id" });
      return false;
    } else {
      return true;
    }
  };

  const updateUserImage = (profileImage) => {
    let obj = {
      picture: profileImage,
      user_id: userId,
    };
    console.log(obj);
    setLoading(true);
    ProfilePictureUpdate(obj, token)
      .then((res) => {
        console.log("profile picture updated ????.........", res);
        if (res.status === true) {
          writeData("userData", res.data);
          setUserData(res.data);
          setsuccessMessage(res.message);
          setTimeout(() => {
            navigation.goBack();
          }, 500);
        }
      })
      .catch((err) => {
        console.log(".......err......", err);
      })
      .finally(() => {
        setLoading(false);
        // setImageData("")
      });
  };

  const createProfile = () => {
    setIsError({});
    setErrorMessage({});
    setmessage("");
    // if (imageData !== null) {
    //   updateUserImage();
    // }
    if (
      userData.fullname != name ||
      userData.gender != gender ||
      userData.dob != moment(date).format("YYYY-MM-DD") ||
      userData.email != email
    ) {
      if (Validation()) {
        let obj = {
          fullname: name,
          mobile: number,
          email: email,
          birthdate: moment(date).format("YYYY-MM-DD"),
          gender: gender,
          address: address,
          user_id: userId,
        };
        console.log("profile details objjjjjj......................", obj);
        setLoading(true);
        ProfileUpdate(obj, token)
          .then(async (res) => {
            console.log("resssssssssssssssppppppppppppppppppp-----------", res);
            if (res.status === true) {
              await writeData("userData", res?.data);
              await writeData("customer_data", res?.data);
              setUserData(res.data);
              setsuccessMessage(res.message);
              setTimeout(() => {
                navigation.goBack();
              }, 500);
            } else {
              if (res.errors?.birthdate) {
                setIsError({ date: true });
                setErrorMessage({ date: res.errors?.birthdate });
              } else if (res.errors?.fullname) {
                setIsError({ name: true });
                setErrorMessage({ name: res.errors?.fullname });
              } else if (res.errors?.email) {
                setIsError({ email: true });
                setErrorMessage({ email: res.errors?.email });
              } else if (res.errors?.mobile) {
                setIsError({ number: true });
                setErrorMessage({ number: res.errors?.mobile });
              }
            }
          })
          .catch((err) => {
            console.log("eeeeerrrrrrrrrrrrrrr...........", err);
          })
          .finally(() => {
            setLoading(false);
          });
      }
    }
  };

  return (
    <View
      style={[
        styles.mastercontainer,
        { backgroundColor: dark ? "#121212" : colors.text },
      ]}
    >
      <View style={styles.headerContainer}>
        <Header leftIconName="menu-outline" />
        <Loader isLoading={loading} />
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', backgroundColor: "#fff"}}>
        <View style={[styles.formContainer,{ backgroundColor: dark ? colors.primary : "#F6F6F6" }]}>
          <TouchableOpacity
            onPress={() => pickImage()}
            style={{ width: 110, height: 110, backgroundColor: 'red', position: 'absolute', left: '55%', transform: [{ translateX: -50 }], borderRadius: 100, overflow: 'hidden', top: -60, zIndex: 9999, }}
          >
            <Image
              source={
                imageData
                  ? { uri: imageData.uri }
                  : userData.picture
                    ? { uri: Configs.BASE_URL + userData.picture }
                    : require("../assets/noprofile.jpg")
              }
              resizeMode="contain"
              style={{
                flex: 1,
                aspectRatio: 1
              }}
            />
          </TouchableOpacity>

          <View style={[styles.inputContainer, {
            backgroundColor: dark ? colors.primary : "#E3E3E3",
            borderColor: isError.name ? "red" : "grey"
          }]}>
            <FontAwesome
              style={styles.logo}
              name="user-circle-o"
              size={19}
              color={dark ? colors.text : "grey"}
            />
            <TextInput
              placeholder="Full Name"
              style={[
                styles.inputField,
                {
                  color: dark ? colors.text : "#2B2B2B",
                },
              ]}
              placeholderTextColor={dark ? colors.text : "grey"}
              value={name}
              onChangeText={(prev) => setName(replaceNumberFromString(prev))}
            />
          </View>
          {isError.name ? (
            <Text
              style={{
                height: 20,
                fontSize: 14,
                color: "red",
                paddingLeft: 5
              }}
            >
              {errorMessage.name}
            </Text>
          ) : null}

          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
            <View style={[{ flex: 0.45, }]}>
              <View style={[
                styles.inputContainer,
                {
                  backgroundColor: dark ? colors.primary : "#E3E3E3",
                  borderColor: isError.date ? "red" : "grey"
                }
              ]}>

                <Fontisto
                  name="date"
                  size={19}
                  color={dark ? colors.text : "#2B2B2B"}
                  style={styles.logo}
                />

                <TouchableOpacity
                  style={[
                    styles.inputField
                  ]}
                  onPress={() => {
                    showDatePicker();
                  }}
                >
                  <Text
                    style={[
                      {
                        fontSize: 15,
                        color: dark ? colors.text : "#2B2B2B",
                        borderTopRightRadius: 8,
                        borderBottomRightRadius: 8,
                      },
                    ]}
                  >
                    {date ? moment(date).format("DD/MM/YYYY") : "DOB *"}
                  </Text>
                </TouchableOpacity>
                <DateTimePickerModal
                  isVisible={isDatePickerVisible}
                  mode={"date"}
                  onConfirm={handleConfirm}
                  onCancel={hideDatePicker}
                  isDarkModeEnabled={true}
                  maximumDate={new Date()}
                />
              </View>
              {isError.date ? (
                <Text
                  style={{
                    height: 20,
                    fontSize: 14,
                    color: "red",
                    paddingLeft: 5
                  }}
                >
                  err
                  {errorMessage.date}
                </Text>
              ) : null}
            </View>
            <View style={[{ flex: 0.45, }]}>
              <View style={[
                styles.inputContainer,
                {
                  backgroundColor: dark ? colors.primary : "#E3E3E3",
                  borderColor: isError.value ? "red" : "grey"
                }
              ]}>

                <Fontisto
                  name="transgender"
                  size={19}
                  color={dark ? colors.text : "#2B2B2B"}
                  style={styles.logo}
                />

                <Dropdown
                  style={[
                    // styles.dropdown,
                    {
                      flex: 1,
                      paddingRight: 5
                    },
                  ]}
                  placeholderStyle={[
                    styles.placeholderStyle,
                    { color: dark ? colors.text : "#2B2B2B" },
                  ]}
                  selectedTextStyle={[
                    styles.selectedTextStyle,
                    { color: dark ? colors.text : "#2B2B2B", marginLeft: 8 },
                  ]}
                  iconStyle={styles.iconStyle}
                  data={data}
                  // search
                  containerStyle={{
                    // backgroundColor: dark ? colors.primary : colors.white,
                    borderWidth: dark ? 0 : 1,
                  }}
                  itemTextStyle={{ color: dark ? colors.text : "black" }}
                  activeColor={false}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  placeholder={t("Gender *")}
                  searchPlaceholder="Search..."
                  value={gender}
                  onFocus={() => setShowFocus(false)}
                  onBlur={() => setShowFocus(false)}
                  onChange={(item) => {
                    setGender(item.value);
                    setIsFocus(false);
                  }}
                />
              </View>
              {isError.value ? (
                <Text
                  style={{
                    height: 20,
                    fontSize: 14,
                    color: "red",
                    marginRight: "6%",
                  }}
                >
                  {errorMessage.value}
                </Text>
              ) : null}
            </View>
          </View>

          <View style={[styles.inputContainer, {
            backgroundColor: dark ? colors.primary : "#E3E3E3",
            marginTop: 20,
            borderColor: "grey"
          }]}>
            <FontAwesome
              style={styles.logo}
              name="phone"
              size={19}
              color={dark ? colors.text : "grey"}
            />
            <TextInput
              placeholder="Phone No."
              editable={false}
              style={[
                styles.inputField,
                {
                  color: dark ? colors.text : "#2B2B2B",
                },
              ]}
              placeholderTextColor={dark ? colors.text : "grey"}
              value={number}
              keyboardType="numeric"
              onChangeText={(prev) => setNumber(prev)}
            />
          </View>

          <View style={[styles.inputContainer, {
            backgroundColor: dark ? colors.primary : "#E3E3E3",
            marginTop: 20,
            borderColor: isError.email ? "red" : "grey"
          }]}>
            <Ionicons
              style={styles.logo}
              name="mail"
              size={19}
              color={dark ? colors.text : "grey"}
            />
            <TextInput
              placeholder="Email ID"
              style={[
                styles.inputField,
                {
                  color: dark ? colors.text : "#2B2B2B",
                },
              ]}
              placeholderTextColor={dark ? colors.text : "grey"}
              value={email}
              keyboardType="email-address"
              onChangeText={(prev) => setEmail(prev)}
            />
          </View>
          {isError.email ? (
            <Text
              style={{
                height: 20,
                fontSize: 14,
                color: "red",
              }}
            >
              {errorMessage.email}
            </Text>
          ) : null}

          <View style={[styles.inputContainer, {
            backgroundColor: dark ? colors.primary : "#E3E3E3",
            marginTop: 20,
            borderColor: isError.name ? "red" : "grey"
          }]}>
            <Ionicons
              style={styles.logo}
              name="location"
              size={19}
              color={dark ? colors.text : "grey"}
            />
            <TextInput
              placeholder="Your address"
              style={[
                styles.inputField,
                {
                  color: dark ? colors.text : "#2B2B2B",
                },
              ]}
              placeholderTextColor={dark ? colors.text : "grey"}
              value={address}
              onChangeText={(prev) => setAddress(prev)}
            />
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: "#F6FA00",
              paddingVertical: 10,
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              borderRadius: 4,
              marginTop: '10%',
            }}
            onPress={() => createProfile()}
          >
            <Text style={{ color: "black", fontSize: 16, fontWeight: "500" }}>
              {t("Save")}
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>


      <TouchableOpacity
        style={styles.lastcontainer}
        onPress={() => LogOut_To_User()}
      >
        <Text
          style={{
            color: dark ? colors.primary : colors.text,
            textDecorationLine: "underline",
            fontSize: 17,
            fontWeight: "500",
            textAlign: 'center'
          }}
        >
          {t("Log Out")}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Cusprofile;

const styles = StyleSheet.create({
  formContainer: {
    borderWidth: 0.6,
    borderColor: "grey",
    marginHorizontal: 20,
    borderRadius: 8,
    paddingVertical: 25,
    paddingHorizontal: 20,
    paddingTop: 60,
    backgroundColor: "#F6F6F6"
  },
  inputContainer: {
    height: 41,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: "#C8C8C8",
    borderRadius: 8,
    overflow: 'hidden',
    paddingLeft: 8
  },
  inputField: {
    flex: 1,

    paddingLeft: 15,
    justifyContent: 'center'
  },
  inputField1: {
    height: 41,
    borderLeftWidth: 0,
  },
  mastercontainer: {
    flex: 1,
    // justifyContent: "space-between",
    // alignItems: "center",
    // borderColor: "red",
    // borderWidth: 5,
  },
  container: {
    position: "relative",
    width: "94%",
    borderWidth: 0.5,
    borderRadius: 5,
    height: "auto",
    // top: -15
  },
  headerContainer: {
    width: "100%",
    zIndex: 9999,
  },
  input: {
    height: 40,
    marginLeft: 12,
    marginRight: 12,
    borderWidth: 0.5,
    borderRadius: 8,
    paddingLeft: 30,
    fontSize: 16,
    // marginBottom: 7,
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
  },
  // icon: {
  //   marginRight: 5,
  // },
  middilecontent: {
    flexDirection: "row",
    justifyContent: "space-around",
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
  icon: {
    position: "absolute",
    left: 20,
    top: "20%",
  },
  icon1: {
    // position: "absolute",
    // left: 20,
    // top: 70,
  },
  lastcontainer: {
    // alignItems: "center",
    // paddingBottom: 30,
    paddingVertical: 15,
    backgroundColor: '#fff'
  },

  logoContainer: {
    backgroundColor: "#E3E3E3",
    padding: 10,
    // borderTopLeftRadius: 8,
    // borderBottomLeftRadius: 8,
    // borderWidth: 0.6,
    // borderColor: "#DCDCDC",
    // borderRightWidth: 0,
  },
  // inputContainer: {
  //   width: "85%",
  //   flexDirection: "row",
  //   justifyContent: "center",
  //   alignItems: "center",
  //   marginBottom: 5,
  //   borderTopLeftRadius: 8,
  //   borderBottomLeftRadius: 8,
  //   borderTopRightRadius: 8,
  //   borderBottomRightRadius: 8,
  //   overflow: "hidden",
  //   borderColor: 'red',
  //   borderWidth: 1
  // },



  logoContainer1: {
    backgroundColor: "#E3E3E3",
    borderWidth: 0.6,
    borderColor: "#DCDCDC",
    borderRightWidth: 0,
  },
  inputContainer1: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    overflow: 'hidden',
    borderRadius: 8,
    borderColor: 'red',
    borderWidth: 1
  },
});
