import { View, Text, StyleSheet, Dimensions, Image } from "react-native";

import React, { useContext, useEffect, useRef, useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../context/AppContext";
import MapView, { Marker } from "react-native-maps";
import { PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import MapViewDirections from "react-native-maps-directions";
import { useTranslation } from "react-i18next";
import Configs from "../configs/Configs";
import io from "socket.io-client";
import { Linking } from "react-native";

const windowheight = Dimensions.get("window").height;
const windowwidth = Dimensions.get("window").width;

const socketEndpoint = "https://ypc-book-server.onrender.com/";
const socket = io(socketEndpoint, {
    transports: ["websocket"],
});
const TripTrack = ({ route }) => {
    const { data } = route.params;

    // console.log(data, "-------------TripTrack-------------");

    const navigation = useNavigation();
    const [mapRegion, setMapRegion] = useState({
        latitude: 28.7041,
        longitude: 77.1025,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    });
    const mapViewRef = useRef();
    const [timeRequiredToReachDriver, setTimeRequiredToReachDriver] = useState("")
    const context = useContext(AppContext);
    const { dark, colors } = context;
    const { t } = useTranslation();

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

    return (

        <MapView
            ref={mapViewRef}
            style={styles.mapView}
            region={mapRegion}
            provider={PROVIDER_GOOGLE}
        >
            <Marker
                coordinate={{
                    latitude: data.s_latitude,
                    longitude: data.s_longitude,
                }}
                draggable
                pinColor={'red'}
                onDragEnd={(e) => {
                    chnageCoardinate(
                        e.nativeEvent.coordinate.longitude,
                        e.nativeEvent.coordinate.latitude
                    );
                }}
            >
                <FontAwesome name='cab' size={24} color='black' />

            </Marker>

            <Marker
                coordinate={{
                    latitude: data.d_latitude,
                    longitude: data.d_longitude
                }}
                draggable
                onDragEnd={(e) => {
                    chnageCoardinate(
                        e.nativeEvent.coordinate.longitude,
                        e.nativeEvent.coordinate.latitude
                    );
                }}
            >
            </Marker>

            <MapViewDirections
                origin={{
                    latitude: data.s_latitude,
                    longitude: data.s_longitude
                }}
                destination={{
                    latitude: data.d_latitude,
                    longitude: data.d_longitude
                }}
                apikey={Configs.GOOGLE_MAPS_API_KEY}
                strokeWidth={4}
                strokeColor={"blue"}
                optimizeWaypoints={true}
                onReady={(result) => {
                    setTimeRequiredToReachDriver(Math.floor(result.duration))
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
    );
};

export default TripTrack;
const styles = StyleSheet.create({
    mapView: {
        height: windowheight,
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
});
