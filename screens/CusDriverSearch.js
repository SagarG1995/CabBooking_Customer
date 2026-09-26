// Created By - sharad yadav //

import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Image,
} from "react-native";
import React, { useContext, useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import MapViewDirections from "react-native-maps-directions";
import AppContext from "../context/AppContext";
import MapView, { Marker } from "react-native-maps";
import { PROVIDER_GOOGLE } from "react-native-maps";
import Configs from "../configs/Configs";
import * as Location from "expo-location";
import { useTranslation } from "react-i18next";
import io from "socket.io-client";
import * as Progress from "react-native-progress";
// import ButtonCom from "./ButtonCom";
import ButtonCom from "../components/ButtonCom";
import CardProgressBar from "../components/CardProgressBar";
import { log } from "react-native-reanimated";
import DriverCard from "../components/DriverCard";
import { findDriverService } from "../services/ApiServices";
import AsyncStorage from "@react-native-async-storage/async-storage";

const windowHeight = Dimensions.get("window").height;
const windowwidth = Dimensions.get("window").width;

// const socketEndpoint = "https://ypc-book-server.onrender.com/";
const socketEndpoint = "https://ypc-realtime-booking.onrender.com?authToken=";

const CusDriverSearch = ({ route }) => {
  const { data } = route.params;
  // console.log(data,"===========CusDriverSearch============");

  const [money, setMoney] = useState(data?.fare ?? 0);
  const navigation = useNavigation();
  const gotoBack = () => navigation.goBack();
  const [location, setLocation] = useState("");
  const [mapRegion, setMapRegion] = useState(null);
  const mapViewRef = useRef();

  const [hasConnection, setConnection] = useState(false);
  const [time, setTime] = useState(null);
  const [BookingList, setBookingList] = useState([]);
  const [count, setCount] = useState(1);
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false)
  const [socketConnection, setSocketConnection] = useState(false);

  const socket = io.connect(socketEndpoint + context.token, {
    transports: ["websocket"],
  });

  useEffect(() => {
    // console.log(context);
    findDriver()
  }, [])

  const findDriver = async (amt = null) => {
    // console.log(JSON.stringify({lat: data?.s_latitude+"", lng: data?.s_longitude+""}));
    // socket.emit("updateUserLocation",{lat: data?.s_latitude+"", lng: data?.s_longitude+""})
    const param = {
      service_type_id: route.params?.service_type_id,
      customer_id: context?.userData?.id,
      fare: amt !== null ? amt : money,
      source: {
        lat: data?.s_latitude,
        lng: data?.s_longitude,
        address: data?.s_address
      },
      dest: {
        lat: data?.d_latitude,
        lng: data?.d_longitude,
        address: data?.d_address
      }
    }
    console.log("findDriver ------------------------  ",param);
    await findDriverService(param).then(res => {
      console.log(res);
    }).catch(err => {
      // console.log(err);
    })
  }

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

      socket.on("driverQuote", (res) => {
        
        const BookingList1 = JSON.parse(res)
        const dlist = BookingList
        BookingList.unshift(BookingList1)
        // setBookingList(dlist)
        // BookingList.unshift(BookingList1)
        console.log('driverQuote ----> ', BookingList);
        // BookingList.push(JSON.parse(res));
        setBookingList(BookingList)
        setTimeout(() => {
          setCount(count + 1)
        }, 1000);

        console.log(" driverQuote === > ", BookingList, typeof BookingList);
      });
    }
    //Sending User ID
    // socket.emit("joinUserRoom", context.userData.id);
    // socket.io.on("open", () => setConnection(true));
    // socket.io.on("close", () => setConnection(false));
    // socket.emit("booking-request", data);

    // socket.on("bookingUpdated", (data) => {
    //   BookingList.push(data);
    //   setCount((count) => count + 1);
    // });

    // socket.on("driverAccept", (data) => {
    //   BookingList.push(data);
    //   setCount((count) => count + 1);
    // });

    // socket.on("cancelTrip", (data) => {
    //   alert("Driver has Cancel Booking");
    //   console.log("Driver has Cancel Booking", data);
    //   navigation.navigate("CancelTrip", data);
    // });

    return function didUnmount() {
      socket.disconnect();
      socket.removeAllListeners();
    };
  }, []);

  console.log('BookingList ------------------ ', BookingList, count);

  const acceptHandler = (data, index) => {
    socket.emit("bookingAccecpt", data);
    console.log('acceptHandler------',data);
    eraseData(index)
    navigation.navigate("VehiclesTrack", { data: data });
  };

  const eraseData = (index) => {
    const dlist = BookingList
    dlist.splice(index, 1)
    setBookingList(dlist)
    setCount(count + 1)
  }

  playSound = async () => {
    // console.log("..........context.soundAlert...........")
    context.soundAlert.playAsync();
  }

  stopPlaying = async () => {
    context.soundAlert.stopAsync();
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      (async () => {
        const bid_price = await AsyncStorage.getItem("bid_price")
        if (bid_price && bid_price !== "") {
          setMoney(bid_price)
          findDriver(bid_price)
        }
        setLoading(true);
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
        });
        chnageCoardinate(
          location?.coords?.longitude,
          location?.coords?.latitude
        );
        setLoading(false);
        // console.log("location cureent is??????????????????", location);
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
    // console.log("Reverse Geocoded:", details);
    let Address = details.subregion + " " + details.city + " " + details.region;
    setLocation(Address);
    setLoading(false);
    // setShowMap(true)
  };

  return (
    <View
      style={{ flex: 1, backgroundColor: dark ? colors.primary : colors.text }}
    >
      {
        // mapRegion !== null &&
        <MapView
          ref={mapViewRef}
          style={styles.mapView}
          region={mapRegion}
          provider={PROVIDER_GOOGLE}
        >
          <Marker
            pinColor={'green'}
            coordinate={{
              latitude: data?.s_latitude,
              longitude: data?.s_longitude,
            }}
          >
          </Marker>

          <Marker
            coordinate={{
              latitude: data?.d_latitude,
              longitude: data?.d_longitude,
            }}
          />

          <MapViewDirections
            origin={{
              latitude: data?.s_latitude,
              longitude: data?.s_longitude,
            }}
            destination={{
              latitude: data?.d_latitude,
              longitude: data?.d_longitude,
            }}
            apikey={Configs.GOOGLE_MAPS_API_KEY}
            strokeWidth={4}
            strokeColor={"blue"}
            optimizeWaypoints={true}
            onReady={(result) => {
              mapViewRef.current.fitToCoordinates(result.coordinates, {
                edgePadding: {
                  right: windowwidth / 20,
                  bottom: windowHeight / 20,
                  left: windowwidth / 20,
                  top: windowHeight / 20,
                },
              });
            }}
          />
        </MapView>
      }

      <View style={{ width: "100%", position: "absolute", height: (BookingList.length > 0) ? '100%' : undefined }}>
        <Header
          leftIconName='menu-outline'
          rightTextName={t("Cancel")}
          CanclePress={gotoBack}
        />
        {
          BookingList && BookingList.length > 0 &&

          <FlatList
            data={BookingList}
            renderItem={({ item, index }) => 
              <DriverCard
                data={item}
                navigation={navigation}
                onAccept={(data) => acceptHandler(data, index)}
                eraseData={() => eraseData(index)}
              />
            }
            keyExtractor={(item, index) => index}
            extraData={count}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: '80%',
              // backgroundColor:'red'
            }}
          />
        }
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: dark ? colors.primary : colors.text,
        }}
      >
        <View style={{ alignItems: "center", marginTop: 10 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "Nunito700",
              color: dark ? colors.text : colors.primary,
            }}
          >
            {t("Your Details")}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: dark ? colors.primary : colors.text,
            padding: 15,
            paddingTop: 5,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Entypo name='location' size={20} color='#8A8A8A' />
            <Text
              style={{
                fontSize: 15,
                fontFamily: "Nunito600",
                lineHeight: 30,
                marginLeft: 8,
                color: dark ? colors.text : colors.primary,
              }}
            >
              {data?.s_address}
            </Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Entypo name='location' size={20} color='#8A8A8A' />
            <Text
              style={{
                fontSize: 15,
                fontFamily: "Nunito600",
                lineHeight: 30,
                marginLeft: 8,
                color: dark ? colors.text : colors.primary,
              }}
            >
              {data?.d_address}
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              // marginTop: 5,
            }}
          >
            <FontAwesome name='money' size={20} color='#8A8A8A' />
            <Text
              style={{
                fontSize: 15,
                fontFamily: "Nunito600",
                lineHeight: 30,
                marginLeft: 8,
                color: dark ? colors.text : colors.primary,
              }}
            >
              {"\u20B9"}
              {money}, {t("Cash")}
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          height: 60,
          backgroundColor: dark ? colors.primary : "#D9D9D9",
          bottom: 10,
          borderWidth: 0,
        }}
      >
        <View
          style={{
            height: 45,
            width: 58,
            backgroundColor: "#B2B2B2",
            borderRadius: 5,
            marginTop: 7,
            marginLeft: "4%",
            justifyContent: "center",
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setMoney((prevmoney) => {
                return parseInt(prevmoney) - 10;
              })
              findDriver(+money - 10)
            }
            }
          >
            <Text
              style={{
                textAlign: "center",
                fontSize: 14,
                fontFamily: "Nunito600",
              }}
            >
              -10
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{ justifyContent: "center" }}>
          <TouchableOpacity
            onPress={() => navigation.navigate("CustomerBiding", { money: money })}
          >
            <Text
              style={{
                fontSize: 25,
                textAlign: "center",
                textAlign: "center",
                fontFamily: "Nunito600",
                color: dark ? colors.text : colors.primary,
              }}
            >
              {"\u20B9"}
              {money}
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={{
            height: 45,
            width: 58,
            backgroundColor: "#F6FA00",
            borderRadius: 5,
            marginTop: 7,
            marginRight: "4%",
            justifyContent: "center",
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setMoney((prevmoney) => {
                return parseInt(prevmoney) + 10;
              })
              findDriver(+money + 10)
            }
            }
          >
            <Text
              style={{
                textAlign: "center",
                fontSize: 14,
                fontFamily: "Nunito600",
              }}
            >
              +10
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CusDriverSearch;
const styles = StyleSheet.create({
  mapView: {
    height: windowHeight * 0.71,
    width: "100%",
  },
  innerList: {
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: "white",
    width: "100%",
    shadowColor: "1px",
    borderRadius: 10,
  },
  image: {
    width: 70,
    height: 70,
    alignItems: "center",
    borderRadius: 50,
  },
  titleSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 2,
  },
  titleName: {
    fontSize: 11,
    color: "black",
    fontFamily: "Nunito600",
  },
  titleNamedark: {
    fontSize: 11,
    color: "black",
    fontFamily: "Nunito600",
  },
  Icon: {
    width: "50%",
    flexDirection: "row",
    marginRight: 85,
    justifyContent: "space-between",
  },
  bottomSection: {
    width: 265,
  },
  priceText: {
    fontSize: 15,
    color: "black",
    fontFamily: "Nunito700",
  },
  priceTextdark: {
    fontSize: 15,
    color: "white",
    fontFamily: "Nunito700",
  },
  time: {
    fontSize: 11,
    color: "black",
  },
  timedark: {
    fontSize: 11,
    color: "white",
  },
});
