// Created By - sharad yadav //

import React, { useContext, useEffect, useState, useRef } from "react";

import {
  View,
  StyleSheet,
  Text,
  TextInput,
  Image,
  Dimensions,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  FlatList,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import Colors from "../configs/colors";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import MapView, { Marker } from "react-native-maps";
import AppContext from "../context/AppContext";
import { PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import { useTranslation } from "react-i18next";
import {
  getFareService,
  refreshToken,
  updateCityOfUser,
} from "../services/ApiServices";
import { clearUserData, readData, writeData } from "../utils/Utils";
import Configs from "../configs/Configs";
import MapViewDirections from "react-native-maps-directions";
import { getVehiclesList } from "../services/ApiServices";
import RBSheet from "react-native-raw-bottom-sheet";
import { io } from "socket.io-client";
import AsyncStorage from "@react-native-async-storage/async-storage";
const windowHeight = Dimensions.get("window").height;
const windowWidth = Dimensions.get("window").width;
const socketEndpoint = "https://ypc-realtime-booking.onrender.com?authToken=";

const Home = (props) => {
  const context = useContext(AppContext);
  const mapViewRef = useRef();
  const { dark, colors, appLanguage, setUserData } = context;
  const navigation = useNavigation();
  const [isFocus, setIsFocus] = useState("");
  const [distanceOfJourney, setDistanceOfJourney] = useState("");
  const [timeRequiredForJourney, setTimeRequiredForJourney] = useState("");
  const [timeRequiredForJourneyInHr, setTimeRequiredForJourneyInHr] =
    useState("");
  const [formErrors, setFormErrors] = useState({});

  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [allWayPoints, setAllWayPoints] = useState([]);
  const [serviceList, setServiceList] = useState([]);
  const [userDetails, setUserDetails] = useState({});
  const [serviceDescription, setserviceDescription] = useState("");
  // const [mapRegion, setMapRegion] = useState({
  //   latitude: 28.7041,
  //   longitude: 77.1025,
  //   latitudeDelta: 0.0922,
  //   longitudeDelta: 0.0421,
  // });
  const [mapRegion, setMapRegion] = useState(null);
  const refRBSheet = useRef();
  const [currentCity, setCurrentCity] = useState("");
  const [mainAmount, setMainAmount] = useState("");
  const [basePriceOfServiceType, setBasePriceOfServiceType] = useState("");
  const [serviceTypeId, setServiceTypeId] = useState();
  const [priceOfferByUser, setPriceOfferByUser] = useState("");
  const [token, setToken] = useState("");
  const [socketConnection, setSocketConnection] = useState(false);
  const { t } = useTranslation();
  const [fare, setFare] = useState("");
  const [extranote, setExtranote] = useState("");
  const [findDriverData, setfindDriverData] = useState(null);
  const [pickupAddress, setPickupAddress] = useState("");
  const [totalDistance, setTotaDistance] = useState("");
  const [travelTime, setTravelTime] = useState("");
  const [fareLoading, setfareLoading] = useState(false);
  var socket = null;

  // let data = {
  //   customerName: userDetails.fullname,
  //   customerEmail: userDetails.email,
  //   user_id: userDetails.id,
  //   //driverId
  //   provider_id: 4322,
  //   //driverId
  //   current_provider_id: 34353,
  //   // Ac,non Ac
  //   service_type_id: serviceTypeId,
  //   price: basePriceOfServiceType,
  //   otp: 79037,
  //   service_type: "AC",
  //   returntrip: "123",
  //   // return_date: "",
  //   status: "ACCEPTED",
  //   cancelled_by: "NONE",
  //   cancel_reason: "mn kiya kr diy",
  //   payment_mode: "CASH",
  //   paid: 0,
  //   amount: 205.5,
  //   // specialNote: "",
  //   // assigned_at:"",
  //   // schedule_at:"",
  //   // started_at:"",
  //   // finished_at:"",
  //   user_rated: 3,
  //   provider_rated: 4,
  //   use_wallet: 10,
  //   surge: 5,
  //   route_key: "fhdrsgxdxcxchxc",
  //   // deleted_at:"",
  //   // created_at:"",
  //   // updated_at:"",
  //   is_track: "NO",
  //   track_distance: 15.8,
  //   track_latitude: 22.8654,
  //   track_longitude: 64.46785,
  //   ref_booking_data: "iygfrtfrtrtyryry",
  //   ref_transaction_data: "fyryryrdyry",
  //   s_latitude: context.pickUpLat ? context.pickUpLat : mapRegion?.latitude,
  //   s_longitude: context.pickUpLong ? context.pickUpLong : mapRegion.longitude,
  //   s_address: context.PickUpLocation ? context.PickUpLocation : " ",
  //   d_latitude: context.destinationLat ? context.destinationLat : mapRegion?.latitude,
  //   d_longitude: context.destinationLong ? context.destinationLong : mapRegion?.longitude,
  //   d_address: context.destinationLocation ? context.destinationLocation : " ",
  //   way_points: allWayPoints,
  //   distance: distanceOfJourney,
  //   travel_time: timeRequiredForJourney,
  // };

  // console.log('token --------- ', context.token);

  const [dest_address, setdest_address] = useState("");

  useEffect(() => {
    clearUserData("dest_address");
    clearUserData("pickup_address");
    clearUserData("pickup_lat");
    clearUserData("pickup_lng");
    clearUserData("dest_lat");
    clearUserData("dest_lng");
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", async () => {
      const dest_address = await AsyncStorage.getItem("dest_address");
      console.log("dest_address========== ", dest_address);
      setdest_address(dest_address);
      currentLocation();
      // setRefreshToken();
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (context.userData.city != currentCity && currentCity != "") {
      Alert.alert(
        "Your City Has Been Changed",
        "Do You Want To Update Your City?",
        [
          {
            text: "No",
            onPress: () => console.log("Cancel Pressed"),
            style: "cancel",
          },
          {
            text: "Yes",
            onPress: () => updateUser(currentCity),
          },
        ]
      );
    }
  }, []);

  const getFare = async (lat, lng, service_type_id = "") => {
    const pickup_address = await AsyncStorage.getItem("pickup_address");
    const dest_address = await AsyncStorage.getItem("dest_address");

    const pickup_lat = await AsyncStorage.getItem("pickup_lat");
    const pickup_lng = await AsyncStorage.getItem("pickup_lng");

    const dest_lat = await AsyncStorage.getItem("dest_lat");
    const dest_lng = await AsyncStorage.getItem("dest_lng");
    if(service_type_id !== ""){
      setIsFocus(service_type_id)      
    }
    if (
      pickup_address &&
      pickup_address !== "" &&
      dest_address &&
      dest_address !== ""
    ) {
      // alert(context.destinationLocation)
      console.log(" mapRegion.latitude  ", mapRegion);
      const param = {
        service_type_id: service_type_id !== "" ? service_type_id : isFocus,
        source: {
          lat: pickup_lat !== "" ? pickup_lat : lat,
          lng: pickup_lng !== "" ? pickup_lng : lng,
          address: pickup_address,
        },
        dest: {
          lat: dest_lat,
          lng: dest_lng,
          address: dest_address,
        },
      };

      console.log(param);
      setfareLoading(true);
      await getFareService(param)
        .then((res) => {
          console.log(res);
          if (res.status) {
            setFare(res?.data?.base_fare);
            setExtranote(res?.data?.extra_note);
            setTravelTime(res?.data?.travel_time);
            // setTravelTime(res?.data?.travel_time)
            setfindDriverData({
              fare: res?.data?.base_fare,
              s_latitude: pickup_lat ? parseFloat(pickup_lat) : lat,
              s_longitude: pickup_lng ? parseFloat(pickup_lng) : lng,
              d_latitude: parseFloat(dest_lat),
              d_longitude: parseFloat(dest_lng),
              s_address: pickup_address,
              d_address: dest_address,
            });
          }
        })
        .catch((err) => {})
        .finally(() => {
          setfareLoading(false);
        });
    } else {
      console.log("get fare else");

      // currentLocation();
    }
  };

  const updateUser = (data) => {
    updateCityOfUser({ city: data })
      .then((res) => {
        if (res.status) {
          context.setUserData({
            ...context.userData,
            city: data,
          });
        }
      })
      .catch((error) => {
        // console.log(error.errors, "--------error-------------");
      });
  };

  const validateData = () => {
    setFormErrors({});

    const errors = {};

    if (basePriceOfServiceType == "") {
      errors.basePriceOfServiceType = "Price is required!";
    }

    let minimumPrice = 0.8 * mainAmount;

    if (priceOfferByUser < minimumPrice) {
      errors.basePriceOfServiceType = `Must be Greater Than ${minimumPrice}₹`;
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return false;
    }

    return true;
  };

  const submit = () => {
    if (validateData() === false) {
      return;
    } else {
      setBasePriceOfServiceType(priceOfferByUser);
      refRBSheet.current.close();
    }
  };

  const currentLocation = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setErrorMsg("Permission to access location was denied");
      return;
    }

    let location = await Location.getCurrentPositionAsync({
      accuracy: 1,
    });

    console.log("location -----", location);
    getAddress({
      latitude: location?.coords?.latitude,
      longitude: location?.coords?.longitude,
    });
    setMapRegion({
      latitude: location?.coords?.latitude,
      longitude: location?.coords?.longitude,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    });

    await AsyncStorage.setItem("pickup_lat", location?.coords?.latitude + "");
    await AsyncStorage.setItem("pickup_lng", location?.coords?.longitude + "");

    chnageCoardinate(location?.coords?.longitude, location?.coords?.latitude);
    setLoading(false);
  };

  const getAddress = async (location) => {
    let address = await Location.reverseGeocodeAsync(location);
    console.log(" address --------------- ", address);
    const curr_address = `${address[0]?.name}, ${address[0]?.district ?? ""}, ${
      address[0]?.city
    }, ${address[0]?.country}`;
    context.setCurrentLocation(
      `${address[0]?.name}, ${address[0]?.district ?? ""}, ${
        address[0]?.city
      }, ${address[0]?.country}`
    );
    await AsyncStorage.setItem("pickup_address", curr_address.toString());
    setPickupAddress(curr_address);
    context.setPickUpLocation(curr_address);
    allServiceList();
    // allServiceList(address[0]?.region);
    // allServiceList("bihar", "Aurangabad");
    // allServiceList(address[0].region, address[0].city);
    setCurrentCity(address[0].city);
    // setCurrentAddress(address[0].name)
  };

  const setRefreshToken = () => {
    readData("refresh_token")
      .then((res) => {
        // console.log('refresh token ------------ ', res);
        refreshToken({ refreshToken: res, user_id: context.userData.id })
          .then((response) => {
            // console.log("setRefreshToken-----------", response);
            if (response.status == true) {
              writeData("user_token", response.access_token);
              writeData("userData", response.data);
              writeData("user_id", response.data.id);
              writeData("refresh_token", response.refresh_token);
              setUserData(response.data);
              setUserDetails(response.data);
            }
          })
          .catch((err) => console.log(err));
      })
      .catch((err) => console.log(err));
  };

  const allServiceList = (state, city) => {
    getVehiclesList(state, city)
      .then((res) => {
        console.log(res, "----------------setServiceList------------");
        if (res?.status === true) {
          const data = res?.data
            ? res.data.map((item, index) => ({ ...item, isSelected: true }))
            : [];
          if (isFocus === "") {
            setIsFocus(data[0]?.service_type_id);
          }
          setServiceList(data);
          setTimeout(() => {
            getFare(
              location?.coords?.latitude,
              location?.coords?.longitude,
              data[0]?.service_type_id
            );
          }, 1000);
        }
      })
      .catch((error) => {
        // console.log(error, "=========error");
      });
  };

  const chnageCoardinate = async (x, y) => {
    setLoading(true);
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
    let Address =
      details?.subregion + " " + details?.city + " " + details?.region;

    setLoading(false);
    setLocation(Address);
  };

  const serviceTypeSelect = (item) => {
    if (dest_address !== "") {
      setIsFocus(item?.service_type_id);
      setserviceDescription(item?.description);
      // let distance = Math.abs(distanceOfJourney - item.km_included_price);
      // let total_Price =
      //   parseFloat(item.base_price) + parseInt(item.km_price * distance);
      // setMainAmount(total_Price);
      // setBasePriceOfServiceType(total_Price);
      setServiceTypeId(parseInt(item.service_type_id));
      // setPriceOfferByUser(total_Price);
      getFare("", "", item?.service_type_id);
    } else {
      Alert.alert("Choose Your Pickup Location And Destination First");
    }
  };

  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity
        onPress={() => serviceTypeSelect(item)}
        style={[
          styles.shadowProp,
          {
            borderWidth: isFocus == item.service_type_id ? 1 : 0,
            borderColor:
              isFocus == item.service_type_id
                ? Colors.primary
                : Colors.lightGrey,
            borderRadius: 10,
            backgroundColor: dark ? "#272c32" : "white",
            marginHorizontal: 5,
            shadowColor: dark ? "black" : "#000",
            width: 83,
            height: 70,
          },
        ]}
        key={item.id}
      >
        {/* <View> */}
        <Image
          source={{ uri: item.image }}
          style={{ height: 50, width: 80, alignSelf: "center" }}
        />
        {/* </View> */}

        <Text
          style={{
            fontSize: 11,
            color: dark ? colors.text : colors.primary,
            fontFamily: "Nunito300",
            textAlign: "center",
          }}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const convertMinsToTime = (mins) => {
    let hours = Math.floor(mins / 60);
    let minutes = Math.floor(mins % 60);
    minutes = minutes < 10 ? "0" + minutes : minutes;
    return `${hours}hrs : ${minutes}mins`;
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: dark ? colors.primary : colors.text },
      ]}
    >
      {mapRegion !== null ? (
        <MapView
          ref={mapViewRef}
          style={styles.mapView}
          region={mapRegion}
          provider={PROVIDER_GOOGLE}
          showsUserLocation={true}
          showsMyLocationButton={false}
          followsUserLocation={true}
          loadingEnabled={true}
        >
          <Marker
            coordinate={{
              latitude: context.pickUpLat
                ? context.pickUpLat
                : mapRegion?.latitude,
              longitude: context.pickUpLong
                ? context.pickUpLong
                : mapRegion.longitude,
            }}
            draggable
            pinColor={"green"}
            onDragEnd={(e) => {
              chnageCoardinate(
                e.nativeEvent.coordinate.longitude,
                e.nativeEvent.coordinate.latitude
              );
            }}
          ></Marker>

          <Marker
            coordinate={{
              latitude: context.destinationLat
                ? context.destinationLat
                : mapRegion?.latitude,
              longitude: context.destinationLong
                ? context.destinationLong
                : mapRegion?.longitude,
            }}
            draggable
            onDragEnd={(e) => {
              chnageCoardinate(
                e.nativeEvent.coordinate.longitude,
                e.nativeEvent.coordinate.latitude
              );
            }}
          />
          <MapViewDirections
            origin={{
              latitude: context.pickUpLat
                ? context.pickUpLat
                : mapRegion?.latitude,
              longitude: context.pickUpLong
                ? context.pickUpLong
                : mapRegion.longitude,
            }}
            destination={{
              latitude: context.destinationLat
                ? context.destinationLat
                : mapRegion?.latitude,
              longitude: context.destinationLong
                ? context.destinationLong
                : mapRegion?.longitude,
            }}
            apikey={Configs.GOOGLE_MAPS_API_KEY}
            strokeWidth={4}
            strokeColor={"blue"}
            optimizeWaypoints={true}
            onReady={(result) => {
              /*Here Time Required For Journey are In min*/
              if (result.duration <= 60) {
                setTimeRequiredForJourney(Math.floor(result.duration));
              } else {
                let requiredTimeInHr = convertMinsToTime(result.duration);
                setTimeRequiredForJourneyInHr(requiredTimeInHr);
                setTimeRequiredForJourney(Math.floor(result.duration));
              }

              /** here Distance Of Journey Are in KM **/
              setDistanceOfJourney(Math.floor(result.distance));

              setAllWayPoints(result.coordinates);
              mapViewRef.current.fitToCoordinates(result.coordinates, {
                edgePadding: {
                  right: windowWidth / 20,
                  bottom: windowHeight / 20,
                  left: windowWidth / 20,
                  top: windowHeight / 20,
                },
              });
            }}
          />
        </MapView>
      ) : (
        <View style={styles.mapView}></View>
      )}

      <View style={styles.locationButtonView}>
        <TouchableOpacity
          onPress={() => {
            context.setPickUpLocation("");
            context.setDestinationLocation("");
            // alert(1)
            currentLocation();
          }}
          style={styles.locateButtonStyle}
        >
          <MaterialIcons name="gps-fixed" size={24} color="black" />
        </TouchableOpacity>
      </View>
      <View
        style={{
          width: "70%",
          height: "auto",
          backgroundColor: "transparent",
          marginHorizontal: "16%",
          zIndex: 1,
          justifyContent: "center",
          position: "absolute",
          top: "5.8%",
        }}
      >
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("PickupLocation", {
              pickupLoc: context.PickUpLocation
                ? context.PickUpLocation
                : context.currentLocation,
              desLoc: context.destinationLocation,
            })
          }
          style={{ flexDirection: "row", alignItems: "center" }}
        >
          <View style={{ marginHorizontal: 10 }}>
            <Image source={require("../assets/green.png")} />
          </View>
          <View style={{ width: "100%" }}>
            <Text
              style={{
                color: dark ? colors.text : "black",
                fontSize: 14,
                fontFamily: "Nunito700",
              }}
            >
              {/* {context.PickUpLocation} */}
              {pickupAddress}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <View
        style={{
          width: "100%",
          justifyContent: "center",
          top: 10,
          position: "absolute",
        }}
      >
        <Header
          leftIconName="menu-outline"
          no_Circle={true}
          headerPropStyle={{
            height: 60,
            marginTop: "5%",
            borderRadius: 5,
            borderWidth: 1,
            borderColor: dark ? "white" : "#E6E6E6",
            width: "98%",
            paddingTop: -10,
            shadowColor: "rgba(0, 0, 0, 0.35)",
            shadowOffset: { width: -5, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 3,
          }}
        />
      </View>

      <View style={styles.discountSection}>
        <View style={styles.discountHeader}>
          <Text style={styles.discountPercentage}>
            {" "}
            {t("You will get 50% discount of your first ride")}
          </Text>
        </View>
        <View
          style={
            {
              height: '100%',
            }
          }
        >
          <View
            // contentContainerStyle={{flexGrow:1, alignItems: "center", height:'100%'}}
            style={[
              styles.driverCardSection,
              { backgroundColor: dark ? colors.primary : colors.text, alignItems: "center",  },
            ]}
          >
            <TouchableOpacity
              style={{
                width: "98%",
                borderWidth: dark ? 0 : 1,
                borderColor: "#E7E7E7",
                borderRadius: 3,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: 10,
                backgroundColor: dark ? colors.primary : "#E7E7E7",
                marginBottom: 5,
                marginTop: 5,
                elevation: 5,
              }}
              onPress={() =>
                navigation.navigate("PickupLocation", {
                  pickupLoc: context.PickUpLocation
                    ? context.PickUpLocation
                    : context.currentLocation,
                  desLoc: context.destinationLocation,
                })
              }
            >
              <FontAwesome
                name="search"
                size={20}
                color={dark ? colors.text : "#6A6A6A"}
              />
              <Text
                style={{
                  width: "91%",
                  justifyContent: "space-between",
                  borderRadius: 3,
                  paddingBottom: 2,
                  fontSize: 18,
                  fontFamily: "Nunito700",
                  textAlign: "left",
                  alignSelf: "center",
                  color: dark ? colors.text : colors.primary,
                }}
              >
                {context.destinationLocation != ""
                  ? context.destinationLocation
                  : t("Search Destination")}
              </Text>
            </TouchableOpacity>
            <View
              style={{
                width: "100%",
                paddingVertical: 2,
              }}
            >
              {serviceList &&
                serviceList.length > 0 &&
                dest_address !== null && (
                  <FlatList
                    data={serviceList}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => index}
                    // extraData={selectedId}
                    horizontal={true}
                    contentContainerStyle={{ paddingVertical: 15 }}
                  />
                )}
            </View>
            {dest_address !== null && (
              <View>
                <Text
                  style={{
                    color: "#01A857",
                    textAlign: "center",
                    paddingHorizontal: 5,
                  }}
                >
                  {extranote}. Travel Time{" "}
                  <Text style={{ fontWeight: "bold" }}>{travelTime}</Text>
                </Text>
              </View>
            )}

            {basePriceOfServiceType && timeRequiredForJourney && (
              <View>
                <Text
                  style={{
                    color: Colors.green,
                    fontSize: appLanguage == "hi" ? 12.5 : 11,
                    textAlign: "center",
                    fontFamily: "Nunito700",
                  }}
                >
                  {t(
                    "Recommeded price excluding possible tolls road and parking fee."
                  )}{" "}
                  <Text style={{ fontFamily: "Nunito800", fontSize: 12 }}>
                    {"INR"} {basePriceOfServiceType}₹
                  </Text>{" "}
                  {t("Travel time")}{" "}
                  {timeRequiredForJourneyInHr
                    ? timeRequiredForJourneyInHr
                    : `${timeRequiredForJourney}mins`}
                </Text>
              </View>
            )}

            {dest_address !== "" && dest_address !== null && (
              <View
                style={{
                  width: "100%",
                  // height: 38,
                  backgroundColor: dark ? colors.primary : "#E7E7E7",
                  borderWidth: dark ? 0 : 1,
                  borderColor: "white",
                  justifyContent: "center",
                  borderRadius: 5,
                  marginTop: 7,
                  paddingVertical: 3,
                }}
              >
                <View
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    alignSelf: "center",
                    alignItems: "center",
                  }}
                >
                  <Ionicons
                    name="cash-outline"
                    size={20}
                    style={{
                      color: dark ? colors.text : Colors.darkgrey,
                      marginLeft: 7,
                    }}
                  />
                  {basePriceOfServiceType && (
                    <TouchableOpacity
                      activeOpacity={1}
                      // onPress={() => navigation.navigate("CustomerBiding")}
                      onPress={() => refRBSheet.current.open()}
                      style={{ marginLeft: 7 }}
                    >
                      <Text
                        style={{
                          fontFamily: "Nunito700",
                          fontSize: 13,
                          color: dark ? colors.text : colors.primary,
                        }}
                      >
                        INR {basePriceOfServiceType}₹, {t("Cash")}
                      </Text>
                    </TouchableOpacity>
                  )}
                  {fareLoading && (
                    <ActivityIndicator
                      color={Colors.black}
                      size={15}
                      animating
                    />
                  )}
                  <Text
                    style={{
                      fontFamily: "Nunito600",
                      fontSize: 12,
                      color: dark ? colors.text : "grey",
                      marginLeft: 5,
                      flex: 1,
                    }}
                  >
                    <Text
                      style={{
                        color: Colors.black,
                        fontSize: 15,
                        textDecorationLine: "underline",
                      }}
                    >
                      INR {fare}, Cash
                    </Text>{" "}
                    {
                      // extranote
                      t("Recommended fare, adjustable")
                    }
                  </Text>
                </View>
              </View>
            )}
            {dest_address !== "" && dest_address !== null && (
              <View
                style={{
                  width: "100%",
                  height: 36,
                  backgroundColor: dark ? colors.primary : "#E7E7E7",
                  borderWidth: dark ? 0 : 1,
                  borderColor: "white",
                  justifyContent: "center",
                  borderRadius: 5,
                  marginTop: 10,
                  marginBottom: 5,
                }}
              >
                <View
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    alignSelf: "center",
                    alignItems: "center",
                  }}
                >
                  <Ionicons
                    name="chatbox-outline"
                    size={20}
                    style={{
                      color: dark ? colors.text : Colors.darkgrey,
                      marginLeft: 7,
                    }}
                  />
                  <TextInput
                    style={{
                      marginLeft: 7,
                      fontFamily: "Nunito600",
                      width: "100%",
                      fontSize: 14,
                      paddingBottom: 3,
                      color: dark ? colors.text : Colors.darkgrey,
                    }}
                    placeholder={t("Additional comment")}
                    placeholderTextColor={dark ? colors.text : Colors.darkgrey}
                  />
                </View>
              </View>
            )}

            {dest_address !== "" && dest_address !== null && (
              <TouchableOpacity
                activeOpacity={0.7}
                disabled={fare == "" ? true : false}
                style={[styles.button]}
                onPress={async () => {
                  if (
                    (context.currentLocation !== "" ||
                      context.PickUpLocation !== "") &&
                    context.destinationLocation !== ""
                  ) {
                    if (fare === "" || fare === undefined || fare === null) {
                      return;
                    }
                    // if (!basePriceOfServiceType) {
                    //   Alert.alert("Please Select Service Type")
                    // } else {
                    await AsyncStorage.removeItem("bid_price");
                    navigation.navigate("CusDriverSearch", {
                      fare: fare,
                      data: findDriverData,
                      service_type_id: isFocus
                    });
                    // }
                  } else {
                    navigation.navigate("PickupLocation", {
                      pickupLoc: context.PickUpLocation
                        ? context.PickUpLocation
                        : context.currentLocation,
                      desLoc: context.destinationLocation,
                    });
                  }
                }}
              >
                <View
                  style={{
                    alignItems: "center",
                    alignSelf: "center",
                    paddingVertical: 3,
                  }}
                >
                  <Text
                    style={[styles.buttonText, { fontFamily: "Nunito600" }]}
                  >
                    {t("Find the Driver")}
                  </Text>
                </View>
              </TouchableOpacity>
            )}

            {(dest_address === "" || dest_address == null) && (
              <Text
                style={{
                  color: Colors.black,
                  textAlign: "center",
                  marginTop: 50,
                  fontFamily: "Nunito600"
                }}
              >
                Please Choose Destination First.
              </Text>
            )}
          </View>
        </View>
      </View>

      <RBSheet
        ref={refRBSheet}
        closeOnPressMask={true}
        dragFromTopOnly={true}
        customStyles={{
          wrapper: {
            backgroundColor: "rgba(0,0,0,0.8)",
          },
          draggableIcon: {
            backgroundColor: "transparent",
          },
          container: {
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
            height: 250,
          },
        }}
      >
        <View style={{ width: "100%", height: "100%", padding: 10 }}>
          <View style={{ width: "100%", height: "100%" }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-evenly",
              }}
            >
              <Text
                style={{
                  color: Colors.black,
                  fontSize: 30,
                  fontFamily: "Nunito600",
                  color: dark ? colors.text : colors.primary,
                }}
              >
                INR
              </Text>

              <View style={{ width: "50%" }}>
                <TextInput
                  style={{
                    color: dark ? colors.text : colors.primary,
                    fontSize: 20,
                    // fontFamily: "Nunito600",
                    borderBottomColor: "#D9D9D9D9",
                    borderBottomWidth: 1,
                    width: "100%",
                  }}
                  editable={true}
                  placeholderTextColor={dark ? colors.text : colors.primary}
                  onChangeText={(value) => setPriceOfferByUser(value)}
                  value={priceOfferByUser.toString()}
                  keyboardType="numeric"
                />
                {formErrors.basePriceOfServiceType && (
                  <View style={{}}>
                    <Text
                      style={{
                        color: "red",
                        // right: 15,
                        marginTop: 5,
                        // opacity: 0.5,
                      }}
                    >
                      {formErrors.basePriceOfServiceType}
                    </Text>
                  </View>
                )}
              </View>
            </View>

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

            <View
              activeOpacity={0.7}
              style={{
                flexDirection: "row",
                marginTop: 20,
                justifyContent: "space-between",
              }}
            >
              <TouchableOpacity
                onPress={() => refRBSheet.current.close()}
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  width: "42%",
                  height: 46,
                  backgroundColor: "#DCDCDC",
                  borderRadius: 5,
                }}
              >
                <Text
                  style={[
                    styles.buttonText,
                    {
                      color: "black",
                      fontFamily: "Nunito600",
                      alignSelf: "center",
                    },
                  ]}
                >
                  {t("Close")}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => submit()}
                style={{
                  alignItems: "center",
                  justifyContent: "center",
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
      </RBSheet>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  locationButtonView: {
    position: "absolute",
    height: Platform.OS == "ios" ? 55 : 42,
    width: Platform.OS == "ios" ? 55 : 42,
    top: 100,
    right: 20,
    backgroundColor: "#fff",
    borderRadius: Platform.OS == "ios" ? 30 : 3,
    elevation: 2,
    shadowOpacity: 0.3,
    shadowRadius: 3,
    shadowOffset: {
      height: 0,
      width: 0,
    },
  },
  locateButtonStyle: {
    height: Platform.OS == "ios" ? 55 : 42,
    width: Platform.OS == "ios" ? 55 : 42,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    backgroundColor: Colors.textInput,
    height: 30,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  },
  button: {
    width: "99%",
    marginTop: 6,
    paddingVertical: 9,
    backgroundColor: "#F6FA00",
    borderRadius: 5,
    alignItems: "center",
    shadowOffset: { width: -5, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 8,
    shadowColor: "lightgrey",
  },
  buttonText: {
    fontSize: 17,
    color: Colors.black,
    marginLeft: 5,
  },

  shadowProp: {
    shadowOffset: { width: -2, height: 4 },
    shadowColor: "#171717",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  mapView: {
    width: "100%",
    height: "70%",
  },
  discountSection: {
    width: "100%",
    justifyContent: "center",
    backgroundColor: "#00B15C",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    flex: 1,
    bottom: 142,
  },
  discountHeader: {
    alignItems: "center",
    paddingVertical: 9,
    justifyContent: "center",
  },
  discountPercentage: {
    color: Colors.white,
    fontFamily: "Nunito600",
    fontSize: 12.5,
    textAlign: "center",
    top: 14,
  },
  driverCardSection: {
    height: "100%",
    width: "100%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,   
    paddingVertical: 10,
    paddingHorizontal: 10,
    top: 10,
  },
});
