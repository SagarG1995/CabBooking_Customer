// Created By - sharad yadav //

import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
} from "react-native";
import React, { useContext, useEffect, useRef, useState } from "react";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import Header from "../components/Header";
import AppContext from "../context/AppContext";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import Configs from "../configs/Configs";
import * as Location from "expo-location";
import Loader from "../components/Loader";
import { writeData } from "../utils/Utils";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width, height } = Dimensions.get("window");
navigator.geolocation = require("react-native-geolocation-service");

const PickupLocation = (props) => {
  const navigation = useNavigation();
  const gotoBack = () => navigation.goBack();
  const mapRef = useRef();
  const [isCurrentAddressModalOpen, setIsCurrentAddressModalOpen] =
    useState(false);
  const [isDestinationAddressModalOpen, setIsDestinationAddressModalOpen] =
    useState(false);
  const [currentAddress, setCurrentAddress] = useState("");
  const [destinationAddress, setDestinationAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const context = useContext(AppContext);
  const { dark, colors } = context;

  // const pickup_input = useRef();
  // const des_input = useRef();

  const [pickupPlaceholder, setPickUpPlaceholder] = useState("Pickup Location");
  const [destPlaceholder, setDestPlaceholder] = useState(
    "Destination Location"
  );

  useEffect(() => {
    // const unsubscribe = navigation.addListener("focus", async () => {
    // console.log(props.route.params?.pickupLoc);
    if (props.route.params?.pickupLoc) {
      setCurrentAddress(props?.route.params?.pickupLoc);
    }
    if (props?.route.params?.desLoc) {
      setDestinationAddress(
        props?.route.params?.desLoc ?? "Destination Location"
      );
    }
    // });
    // return unsubscribe;
  }, []);

  useEffect(() => {
    setFormErrors({});
    if (destinationAddress && currentAddress) {
      setTimeout(() => {
        navigation.goBack();
      }, 2000);
    }
  }, [destinationAddress, currentAddress]);

  const closePickUpLocationationModal = () => {
    setIsCurrentAddressModalOpen(false);
  };

  const closeDestinationLocationModal = () => {
    setIsDestinationAddressModalOpen(false);
  };

  const validateData = () => {
    setFormErrors({});

    const errors = {};

    if (destinationAddress == "") {
      errors.destinationAddress = "Destination address is required!";
    }

    if (currentAddress == "") {
      errors.currentAddress = "Pickup address is required!";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return false;
    }

    return true;
  };

  const currentUserLocation = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setErrorMsg("Permission toAccess Location was denied");
      // setLoading(false)
      return;
    }
    let location = await Location.getCurrentPositionAsync({
      enableHighAccuracy: true,
    });

    const reverseGeocodedAddress = await Location.reverseGeocodeAsync({
      longitude: location.coords.longitude,
      latitude: location.coords.latitude,
    });

    const [details] = reverseGeocodedAddress;
    let Address = details.district + " " + details.name + " " + details.city;
    setCurrentAddress(Address);
    setLoading(false);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: dark ? "#121212" : colors.text },
      ]}
    >
      <Header leftIconName="arrow-back" onPress1={gotoBack} />
      <Loader isLoading={loading} />
      <View
        style={[
          styles.content,
          { backgroundColor: dark ? "#121212" : colors.text },
        ]}
      >
        <TouchableOpacity
          style={{ width: "94%" }}
          onPress={() => setIsCurrentAddressModalOpen(true)}
        >
          <View
            style={[
              styles.locationBox,
              {
                borderTopLeftRadius: 6,
                borderTopRightRadius: 6,
                backgroundColor: dark ? colors.primary : "#EFEFEF",
                borderBottomWidth: dark ? 0 : 1,
              },
            ]}
          >
            <Image
              style={{ left: 10 }}
              source={require("../assets/green.png")}
            />
            <Text
              numberOfLines={1}
              style={{
                left: 20,
                fontSize: 15,
                fontFamily: "Nunito600",
                lineHeight: 19.11,
                textAlign: "center",
                color: dark ? colors.text : "black",
              }}
            >
              {currentAddress ? currentAddress : "Pickup Location"}
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ width: "94%" }}
          onPress={() => setIsDestinationAddressModalOpen(true)}
        >
          <View
            style={[
              styles.locationBox,
              {
                borderBottomLeftRadius: 6,
                borderBottomRightRadius: 6,
                backgroundColor: dark ? colors.primary : "#EFEFEF",
                borderBottomWidth: dark ? 0 : 1,
              },
            ]}
          >
            <Image style={{ left: 10 }} source={require("../assets/red.png")} />
            <Text
              numberOfLines={1}
              style={{
                left: 20,
                fontSize: 15,
                fontFamily: "Nunito600",
                lineHeight: 19.11,
                textAlign: "center",
                color: dark ? colors.text : "black",
              }}
            >
              {destinationAddress ? destinationAddress : "Destination Location"}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      {formErrors.currentAddress && (
        <View style={{ marginHorizontal: 25 }}>
          <Text
            style={{
              color: "red",
              marginLeft: 5,
              marginTop: 5,
              // opacity: 0.5,
            }}
          >
            {formErrors.currentAddress}
          </Text>
        </View>
      )}
      <View
        style={[styles.PickUpLocationation, { borderTopWidth: dark ? 0 : 1 }]}
      >
        <TouchableOpacity
          onPress={() => {
            currentUserLocation();
          }}
        >
          <View
            style={{
              width: "auto",
              height: 50,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <MaterialIcons
              name="my-location"
              size={24}
              color={dark ? colors.text : "black"}
            />
            <Text
              style={{
                marginLeft: 5,
                fontSize: 15,
                fontFamily: "Nunito600",
                color: dark ? colors.text : "black",
              }}
            >
              Current Location
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isCurrentAddressModalOpen}
        onRequestClose={closePickUpLocationationModal}
        backButtonClose={true}
      >
        <View style={styles.searchModalOverlay}>
          <View style={styles.seacrhModalContainer}>
            <View style={styles.seacrhModalBody}>
              <GooglePlacesAutocomplete
                placeholder={pickupPlaceholder}
                minLength={2}
                listViewDisplayed={"auto"}
                fetchDetails={true}
                GooglePlacesDetailsQuery={{ fields: "geometry" }}
                onPress={async (data, details = null) => {
                  // console.log(data,"====================details=====================");
                  // let Data = data.description
                  // let DataArray = str.split(",")

                  setIsCurrentAddressModalOpen(false);
                  setCurrentAddress(data.description);
                  context.setPickUpLat(details.geometry.location.lat);
                  context.setPickUpLong(details.geometry.location.lng);
                  await AsyncStorage.setItem(
                    "pickup_lat",
                    details.geometry.location.lat+""
                  );
                  await AsyncStorage.setItem(
                    "pickup_lng",
                    details.geometry.location.lng+""
                  );
                  context.setPickUpLocation(data.description);
                  await AsyncStorage.setItem("pickup_address", data.description )
                  // writeData("userPickUpDetails", {
                  //   address: data.description,
                  //   pickUpLat: details.geometry.location.lat,
                  //   pickUpLong: details.geometry.location.lng,
                  // });
                }}
                query={{
                  key: Configs.GOOGLE_MAPS_API_KEY,
                  language: "en",
                  components: "country:in",
                }}
                PickUpLocationation={true}
                PickUpLocationationLabel={currentAddress}
                nearbyPlacesAPI="GooglePlacesSearch"
                GooglePlacesSearchQuery={{
                  rankby: "distance",
                }}
                enablePoweredByContainer={false}
              />
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isDestinationAddressModalOpen}
        onRequestClose={closeDestinationLocationModal}
        backButtonClose={true}
      >
        <View style={styles.searchModalOverlay}>
          <View style={styles.seacrhModalContainer}>
            <View style={styles.seacrhModalBody}>
              <GooglePlacesAutocomplete
                placeholder={destPlaceholder}
                minLength={2}
                listViewDisplayed={"auto"}
                fetchDetails={true}
                GooglePlacesDetailsQuery={{ fields: "geometry" }}
                onPress={async(data, details = null) => {
                  setIsDestinationAddressModalOpen(false);
                  setDestinationAddress(data.description);

                  context.setDestinationLat(details.geometry.location.lat);
                  context.setDestinationLong(details.geometry.location.lng);
                  context.setDestinationLocation(data.description);

                  await AsyncStorage.setItem(
                    "dest_lat",
                    details.geometry.location.lat+""
                  );
                  await AsyncStorage.setItem(
                    "dest_lng",
                    details.geometry.location.lng+""
                  );
                  context.setPickUpLocation(data.description);
                  await AsyncStorage.setItem("dest_address", data.description )
                  // writeData("userDestinationDetails", {
                  //   destinationAddress: data.description,
                  //   DestinationLat: details.geometry.location.lat,
                  //   DestinationLong: details.geometry.location.lng,
                  // });
                  {
                    if (validateData() === false) {
                      return;
                    } else {
                      setTimeout(() => {
                        navigation.goBack();
                      }, 2000);
                    }
                  }

                  let destinationLocation = destinationLocation;
                }}
                query={{
                  key: Configs.GOOGLE_MAPS_API_KEY,
                  language: "en",
                  components: "country:in",
                }}
                PickUpLocationation={true}
                PickUpLocationationLabel={destinationAddress}
                nearbyPlacesAPI="GooglePlacesSearch"
                GooglePlacesSearchQuery={{
                  rankby: "distance",
                }}
                enablePoweredByContainer={false}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    //    borderWidth:1,
    alignItems: "center",
    backgroundColor: "white",
  },
  header: {
    width: "100%",
    height: 60,
    borderColor: "lightgrey",
    alignItems: "flex-start",
    justifyContent: "center",
    // borderWidth:1,
    top: 30,
  },
  content: {
    width: "100%",
    height: 200,
    //    borderWidth:1,
    alignItems: "center",
    backgroundColor: "white",
    justifyContent: "center",
    top: 20,
  },
  locationBox: {
    height: 55,
    borderBottomWidth: 1,
    borderColor: "lightgrey",
    alignItems: "center",
    backgroundColor: "#EFEFEF",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  PickUpLocationation: {
    width: "100%",
    height: 50,
    borderTopWidth: 1,
    borderColor: "#DDDDDD",
    position: "absolute",
    bottom: 10,
    alignItems: "center",
  },

  searchModalOverlay: {
    justifyContent: "center",
    alignItems: "center",
    width: width,
    height: height,
  },

  seacrhModalContainer: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: "#d1d1d1",
  },
  seacrhModalBody: {
    flex: 1,
    padding: 8,
  },
});

export default PickupLocation;
