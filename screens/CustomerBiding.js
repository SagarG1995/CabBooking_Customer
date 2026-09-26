// Created By - sharad yadav //

import React, { useContext, useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  FlatList,
  StatusBar,
  ImageBackground,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../configs/colors";
import Header from "../components/Header";
import KeyboardAvoidingView from "react-native/Libraries/Components/Keyboard/KeyboardAvoidingView";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../context/AppContext";
import MapView, { Marker } from "react-native-maps";
import { PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import { useTranslation } from "react-i18next";
import Loader from "../components/Loader";
import AsyncStorage from "@react-native-async-storage/async-storage";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

const CustomerBiding = (props) => {
  const [text, onChangeText] = React.useState(props.route.params?.money);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const [location, setLocation] = useState("");
  const [mapRegion, setMapRegion] = useState({
    latitude: 28.7041,
    longitude: 77.1025,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const { t } = useTranslation();

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      (async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setErrorMsg("Permission to access location was denied");
          return;
        }

        let location = await Location.getCurrentPositionAsync({});
        setMapRegion({
          latitude: location?.coords?.latitude,
          longitude: location?.coords?.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        })
        chnageCoardinate(location?.coords?.longitude, location?.coords?.latitude)

      })();
    });
    return unsubscribe;
  }, [navigation]);

  const chnageCoardinate = async (x, y) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Permission toAccess Location was denied");
      return;
    }
    let location = await Location.getCurrentPositionAsync({
      enableHighAccuracy: true,
    });

    const reverseGeocodedAddress = await Location.reverseGeocodeAsync({
      longitude: x,
      latitude: y,
    });

    setMapRegion({
      longitude: x,
      latitude: y,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    });

    const [details] = reverseGeocodedAddress;
    // console.log("Reverse Geocoded:", details);
    let Address = details.subregion + " " + details.city + " " + details.region;

    // console.log("detail address...............:", Address);
    setLocation(Address);
    // setShowMap(true)
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        { backgroundColor: dark ? colors.primary : colors.text },
      ]}
    >
      <MapView
        style={styles.mapView}
        region={mapRegion}
        // onRegionChange={(region) => setMapRegion(region)}
        provider={PROVIDER_GOOGLE}
      >
        <Marker
          coordinate={{
            latitude: mapRegion?.latitude,
            longitude: mapRegion?.longitude,
          }}
          draggable
          pinColor={'green'}
          onDragEnd={(e) => {
            chnageCoardinate(
              e.nativeEvent.coordinate.longitude,
              e.nativeEvent.coordinate.latitude
            );
          }}
        />
      </MapView>
      {/* <TouchableOpacity
        style={[
          styles.leftIconContainer,
          {
            borderColor: dark ? colors.text : "grey",
            backGroundColor: dark ? colors.primary : colors.text,
          },
        ]}
        onPress={() => navigation.openDrawer()}
      >
        <Ionicons name="menu-outline" size={40} color={"black"} />
      </TouchableOpacity> */}
      <View>
        <View
          style={{
            height: 60,
            width: "100%",
            justifyContent: "center",
            backgroundColor: dark ? colors.primary : colors.text,
            borderTopLeftRadius: 50,
            borderTopRightRadius: 50,
            position: "absolute",
            bottom: 0,
          }}
        >
          <View style={{}}>
            <View
              style={{
                backgroundColor: dark ? colors.primary : colors.text,
                borderTopLeftRadius: 50,
                borderTopRightRadius: 50,
                alignItems: "center",
                paddingVertical: 10,
                paddingHorizontal: 10,
              }}
            >
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-around",
                }}
              >
                <Text
                  style={{
                    color: Colors.black,
                    fontSize: 36,
                    fontFamily: "Nunito600",
                    marginLeft: 10,
                    color: dark ? colors.text : colors.primary,
                  }}
                >
                  INR
                </Text>

                <TextInput
                  style={{
                    color: dark ? colors.text : colors.primary,
                    fontSize: 36,
                    fontFamily: "Nunito600",
                    textAlign: "center",
                    marginRight: 60,
                    width: 150,
                  }}
                  editable={true}
                  placeholderTextColor={dark ? colors.text : colors.primary}
                  onChangeText={onChangeText}
                  value={`${text}`}
                  keyboardType="numeric"
                />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  width: "65%",
                  height: 0,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9D9",
                  left: "20%",
                }}
              ></View>

              <View style={{ marginVertical: 7, left: 10 }}>
                <Text
                  style={{
                    color: dark ? colors.text : "#7D7D7D",
                    fontSize: 14,
                    fontFamily: "Nunito600",
                    textAlign: "center",
                  }}
                >
                  {t("Recommended fare, Adjustable")}
                </Text>
              </View>

              <View style={{ marginTop: 10 }}>
                <View
                  style={{
                    width: "100%",
                    // height:50,
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: dark ? colors.primary : "#F7F7F7",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.8,
                    elevation: 3,
                    justifyContent: "center",
                    borderRadius: 5,
                    // borderWidth: 1,
                    borderColor: "white",
                  }}
                >
                  <View
                    style={{
                      paddingRight: 8,
                      backgroundColor: dark ? colors.primary : "#F7F7F7",
                      paddingVertical: 12.2,
                      // paddingHorizontal: 12,
                    }}
                  >
                    <Image
                      style={{ width: 35, height: 35 }}
                      source={require("../assets/money.jpg")}
                    />
                  </View>
                  <View style={{ width: "85%", justifyContent: "center" }}>
                    <Text
                      style={[
                        styles.sheetInput,
                        {
                          backgroundColor: dark ? colors.primary : "#F7F7F7",
                          color: dark ? colors.text : colors.primary,
                          fontFamily: "Nunito600",
                        },
                      ]}
                    >
                      {" "}
                      {t("Cash")}
                    </Text>
                  </View>
                </View>
              </View>

              <View activeOpacity={0.7} style={[styles.button]}>
                <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  style={{
                    alignItems: "center",
                    width: "42%",
                    height: 46,
                    // borderWidth: 1,
                    backgroundColor: "#DCDCDC",
                    borderRadius: 5,
                  }}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      { color: "black", fontFamily: "Nunito600" },
                    ]}
                  >
                    {t("Close")}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={async () => {

                    await AsyncStorage.setItem("bid_price", text+"")
                    navigation.goBack()
                  }}
                  style={{
                    alignItems: "center",
                    width: "42%",
                    height: 46,
                    // borderWidth: 1,
                    backgroundColor: "#F6FA00",
                    borderRadius: 5,
                  }}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      { color: "black", fontFamily: "Nunito600" },
                    ]}
                  >
                    {t("Done")}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default CustomerBiding;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    height: windowheight,
  },

  input: {
    backgroundColor: Colors.textInput,
    height: 30,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  },

  sheetInput: {
    backgroundColor: "#F7F7F7",
    height: 20,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    color: Colors.lightGrey,
    fontSize: 17,
  },
  button: {
    marginTop: "8%",
    borderRadius: 5,
    marginHorizontal: 5,
    width: windowwidth - 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftIconContainer: {
    width: "100%",
    height: 38,
    justifyContent: "center",
    alignItems: "flex-start",
    // borderWidth: 2,
    borderRadius: 50,
    marginLeft: 10,
    marginTop: 26,
    position: "absolute"
  },
  buttonText: {
    fontSize: 16,
    marginLeft: 5,
    paddingVertical: 10,
  },
  mapView: {
    height: "85%",
    width: "100%",
  }
});
