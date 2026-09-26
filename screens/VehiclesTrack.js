import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity, ToastAndroid } from "react-native";

import React, { useContext, useEffect, useRef, useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../context/AppContext";
import MapView, { Marker } from "react-native-maps";
import { PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";
import MapViewDirections from "react-native-maps-directions";
import { useTranslation } from "react-i18next";
import Configs from "../configs/Configs";
import io from "socket.io-client";
import { Linking } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import RBSheet from "react-native-raw-bottom-sheet";
import DriverDetails from "../components/DriverDetails";

const windowheight = Dimensions.get("window").height;
const windowwidth = Dimensions.get("window").width;

// const socketEndpoint = "https://ypc-book-server.onrender.com/";
const socketEndpoint = "https://ypc-realtime-booking.onrender.com?authToken=";
const VehiclesTrack = (props) => {
  // console.log(
  //   props.route.params.data,
  //   "------------VehiclesTrack----------------"
  // );
  const navigation = useNavigation();
  const [mapRegion, setMapRegion] = useState(null);
  const [driverLocation, setDriverLocation] = useState({
    latitude: parseFloat(props.route.params?.data?.driver?.driver_lat),
    longitude: parseFloat(props.route.params?.data?.driver?.driver_lng),
  });
  const mapViewRef = useRef();
  const [timeRequiredToReachDriver, setTimeRequiredToReachDriver] =
    useState("");
  const sheetRef = useRef();
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [hasConnection, setConnection] = useState(false);
  const [time, setTime] = useState(null);
  const [socketConnection, setSocketConnection] = useState(false);
  const [driverStatus, setDriverStatus] = useState("Driver is on the way");
  const [driverReachedData, setDriverReachedData] = useState(null)

  useEffect(() => {
    // sheetRef.current.open()
  }, [])
  const socket = io.connect(socketEndpoint + context.token, {
    transports: ["websocket"],
  });

  useEffect(function didMount() {
    if (context.token && socket !== null) {
      socket.on("open", () => {
        setSocketConnection(true);
        console.log("connected ----------------");
      });
      socket.on("close", (res) => {
        setSocketConnection(false);
        console.log("connection close ==> ", res);
      });
      socket.on("error", (err) => {
        setSocketConnection(false);
        console.log(err);
      });
      socket.on("connect_error", (err) => {
        setSocketConnection(false);
        console.log("conn err === > ", err);
      });

      socket.on("driverReached", (data) => {
        // console.log(" driverReached === > ", data);
        setDriverReachedData(JSON.parse(data))
        setDriverStatus("Driver Reached")
        ToastAndroid.show("Driver has arrived", ToastAndroid.LONG);
      });

      socket.on("liveLocationUpdate", (data) => {
        console.log(" liveLocationUpdate === > ", data);
        const _data = JSON.parse(data)
        setDriverLocation({
          latitude: parseFloat(_data?.lat),
          longitude: parseFloat(_data?.lng)
        })
      });
    }
    //Sending User ID
    // socket.emit("joinUserRoom", context.userData.id);
    // socket.io.on("open", () => setConnection(true));
    // socket.io.on("close", () => setConnection(false));

    // socket.on("time-msg", (data) => {
    //   console.log(new Date(data.time).toString());
    // });

    // socket.on("finishTripDriver", (data) => {
    //   alert("Trip Ended");
    //   // navigation.navigate("FinishTrip");
    //   navigation.navigate("HomeScreen");
    // });

    // socket.on("cancelTripDriver", (data) => {
    //   alert("Trip canceled");
    //   // navigation.navigate("CancelTrip");
    //   navigation.navigate("HomeScreen");

    // });

    // socket.on("driverReach", (data) => {
    //   console.log(data, "------------driverReach----------");
    //   navigation.navigate("CusDriverDetails", { data: data });
    // });

    return function didUnmount() {
      // socket.disconnect();
      // socket.removeAllListeners();
    };
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      (async () => {
        setLoading(true);
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setErrorMsg("Permission to access location was denied");
          return;
        }

        let location = await Location.getCurrentPositionAsync({});

        const pickup_lat = await AsyncStorage.getItem("pickup_lat");
        const pickup_lng = await AsyncStorage.getItem("pickup_lng");
        console.log(props.route.params?.data);

        setMapRegion({
          // latitude: parseFloat(pickup_lat),
          // longitude: parseFloat(pickup_lng),
          latitude: parseFloat(props.route.params?.data?.source?.lat),
          longitude: parseFloat(props.route.params?.data?.source?.lng),
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });

        setDriverLocation({
          latitude: parseFloat(props.route.params?.data?.driver?.driver_lat),
          longitude: parseFloat(props.route.params?.data?.driver?.driver_lng),
        });

        // console.log('driver ---- ', driverLocation);

        // chnageCoardinate(parseFloat(pickup_lng), parseFloat(pickup_lat));

        setLoading(false);
      })();
    });
    return unsubscribe;
  }, [navigation]);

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
    let Address = details.subregion + " " + details.city + " " + details.region;
    setLoading(false);
  };

  makeCall = (phoneNumber) => {
    if (phoneNumber !== null) {
      Linking.openURL(`tel:${phoneNumber}`);
    }
  };

  console.log('mapRegion --- ', mapRegion);
  console.log('driverLocation --- ', driverLocation);

  useEffect(() => {
    if (driverReachedData?.otp) {
      console.log('driverReachedData ---> ', driverReachedData);

      setMapRegion({
        latitude: parseFloat(driverReachedData?.d_latitude),
        longitude: parseFloat(driverReachedData?.d_longitude),
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      })

      setDriverLocation({
        latitude: parseFloat(driverReachedData?.s_latitude),
        longitude: parseFloat(driverReachedData?.s_longitude),
      })

    }
  }, [driverReachedData])

  return (
    <View
      style={{ flex: 1, backgroundColor: dark ? colors.primary : colors.text }}
    >
      {(mapRegion !== null && driverLocation != null) && (
        <MapView
          ref={mapViewRef}
          style={styles.mapView}
          region={mapRegion}
          provider={PROVIDER_GOOGLE}
        >
          <Marker
            coordinate={{
              latitude: mapRegion?.latitude,
              longitude: mapRegion.longitude,
            }}
            // draggable
            pinColor={"red"}
          // onDragEnd={(e) => {
          //   chnageCoardinate(
          //     e.nativeEvent.coordinate.longitude,
          //     e.nativeEvent.coordinate.latitude
          //   );
          // }}
          />

          <Marker
            coordinate={{
              // latitude: context.destinationLat
              //   ? context.destinationLat
              //   : mapRegion?.latitude,
              // longitude: context.destinationLong
              //   ? context.destinationLong
              //   : mapRegion?.longitude,
              // latitude: props.route.params.data?.driverData?.lati,
              // longitude: props.route.params.data?.driverData?.log
              latitude: driverLocation?.latitude,
              longitude: driverLocation?.longitude
            }}
            draggable={false}
          // onDragEnd={(e) => {
          //   chnageCoardinate(
          //     e.nativeEvent.coordinate.longitude,
          //     e.nativeEvent.coordinate.latitude
          //   );
          // }}
          >
            <FontAwesome name="cab" size={24} color="black" />
          </Marker>

          <MapViewDirections
            origin={{
              latitude: driverLocation?.latitude,
              longitude: driverLocation?.longitude,
            }}
            destination={{
              // latitude: props.route.params.data.driverData.lati,
              // longitude: props.route.params.data.driverData.log

              latitude: mapRegion?.latitude,
              longitude: mapRegion?.longitude,
            }}
            apikey={Configs.GOOGLE_MAPS_API_KEY}
            strokeWidth={4}
            strokeColor={"blue"}
            optimizeWaypoints={true}
            onReady={(result) => {
              setTimeRequiredToReachDriver(Math.floor(result.duration));
              mapViewRef.current.fitToCoordinates(result.coordinates, {
                edgePadding: {
                  right: windowwidth / 20,
                  bottom: windowheight / 20,
                  left: windowwidth / 20,
                  top: windowheight / 20,
                },
              });
            }}
          />
        </MapView>
      )}

      <View
        style={{
          flex: 1,
          backgroundColor: dark ? colors.primary : colors.text,
          paddingVertical: 20
        }}
      >
        <View style={{ backgroundColor: dark ? colors.primary : colors.text }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "Nunito700",
              color: dark ? colors.text : colors.primary,
              textAlign: "center",
            }}
          >
            {parseInt(timeRequiredToReachDriver) + " min"}
          </Text>

          <Text
            style={{
              fontSize: 15,
              fontFamily: "Nunito600",
              lineHeight: 20,
              textAlign: "center",
              color: dark ? colors.text : colors.primary,
            }}
          >
            {
              // t("Ride Initiated")
              driverStatus
            }
          </Text>
          <Text
            style={{
              fontSize: 15,
              fontFamily: "Nunito600",
              lineHeight: 20,
              textAlign: "center",
              color: dark ? colors.text : colors.primary,
            }}
          >
            {props.route.params.data.driverData?.numberPlate +
              "-" +
              props.route.params.data.driver?.driverVehicleModel}
          </Text>
        </View>
        <View style={{ flex: 1, paddingTop: 20, paddingHorizontal: 15 }}>
          <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }} onPress={() => sheetRef.current.open()}>
            <View style={styles.image}>
              <Image
                style={styles.catPic}
                // source={{uri:props.route.params.data?.driverData?.image}}
                source={require("../assets/driver1.png")}
              />
            </View>
            <View style={{ marginLeft: 20 }}>
              <Text style={styles.text}>
                {props.route.params.data?.driver?.driverFirstName +
                  " " +
                  props.route.params.data?.driver?.driverLastName}
              </Text>
              <Text style={styles.text}>
                Vehicle Model :{" "}
                {props.route.params.data?.driver?.driverVehicleModel}
              </Text>
              <Text style={styles.text}>
                Vehicle Number : {props.route.params.data?.driver?.number}
              </Text>
            </View>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Text style={[styles.text, { fontWeight: 'bold' }]} >Your OTP</Text>
              <Text style={[styles.text, { fontWeight: 'bold', fontSize: 16, marginTop: 10 }]}>
                {
                  (driverReachedData?.otp) ? driverReachedData?.otp : '----'
                }
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <RBSheet
        ref={sheetRef}
        closeOnDragDown={true}
        animationType="slide"
        height={windowheight - 300}
        openDuration={250}
        customStyles={{
          wrapper: {
          },
          draggableIcon: {
            backgroundColor: "#000",
          },
          container: {
            // paddingTop: 15,
          },
        }}
      >
        <DriverDetails data={props.route.params?.data} otp={driverReachedData?.otp} />
      </RBSheet>
    </View>
  );
};

export default VehiclesTrack;
const styles = StyleSheet.create({
  mapView: {
    height: windowheight * 0.7,
    width: "100%",
  },
  image: {
    height: 70,
    width: 70,
    borderRadius: 50,
    borderColor: "blue",
    borderWidth: 0.5,
  },
  catPic: {
    resizeMode: "contain",
    borderRadius: 50,
    height: 70,
    width: 70,
  },
  starSelected: {
    color: "#ffb300",
  },
  starUnselected: {
    color: "#aaa",
  },
  text: {
    fontSize: 13,
    fontFamily: "Nunito600",
    color: "#000",
  },
});
