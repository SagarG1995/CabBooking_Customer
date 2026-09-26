import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import React from "react";
import colors from "../configs/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { StarRatingDisplay } from "react-native-star-rating-widget";

const DriverDetails = (props) => {
  const rating = props?.data?.driver?.driverRating;
  return (
    <View style={styles.container}>
      <View style={styles.block}>
        <Image
          style={styles.catPic}
          // source={{uri:props.route.params.data?.driverData?.image}}
          source={require("../assets/driver1.png")}
        />
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={styles.label}>Driver Name :</Text>
          <Text style={styles.text}>
            {props.data?.driver?.driverFirstName}{" "}
            {props.data?.driver?.driverLastName}
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Text style={styles.label}>Driver Rating:</Text>
          <View style={{}}>
            <StarRatingDisplay rating={rating} starSize={18}  starStyle={{ }} />
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Text style={styles.label}>Vehicle Model:</Text>
          <Text style={styles.text}>
            {props.data?.driver?.driverVehicleModel}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Text style={styles.label}>Vehicle Number:</Text>
          <Text style={styles.text}>{props.data?.driver?.number}</Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Text style={styles.label}>Pickup Location:</Text>
          <Text style={styles.text}>{props.data?.source?.address}</Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Text style={styles.label}>Drop Location:</Text>
          <Text
            style={[styles.text, { width: "70%", textAlign: "right" }]}
            numberOfLines={2}
          >
            {props.data?.dest?.address}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Text style={styles.label}>Arrival Time to pick:</Text>
          <Text style={styles.text}>
            {props.data?.driver?.driverArraivalTime}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-around",
            marginTop: 30,
          }}
        >
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.btnText}>Call Driver</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text
        style={[
          styles.text,
          { textAlign: "center", color: "#3C3C3C", marginTop: 10 },
        ]}
      >
        Need any help regarding driver’s information?
      </Text>
      <View
        style={{
          flexDirection: "row",
          marginTop: 15,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontFamily: "Nunito500",
            fontSize: 16,
            color: "#000",
            marginRight: 10,
          }}
        >
          OTP
        </Text>
        <View
          style={{
            backgroundColor: "#D9D9D9",
            width: 134,
            height: 32,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{ fontFamily: "Nunito500", fontSize: 16, color: "#000" }}
          >
            {
              props?.otp ? props?.otp : "----"
            }
          </Text>
        </View>
      </View>
    </View>
  );
};

export default DriverDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor:'pink',
    marginHorizontal: 15,
    justifyContent: "center",
  },
  block: {
    paddingHorizontal: 15,
    paddingBottom: 30,
    borderColor: "#DCDCDC",
    borderWidth: 1,
    borderRadius: 5,
  },
  label: {
    fontSize: 14,
    color: "#000",
    fontFamily: "Nunito600",
    fontWeight: "bold",
  },
  text: {
    fontSize: 13,
    color: "#000",
    fontFamily: "Nunito500",
  },
  btn: {
    backgroundColor: "#E7E7E7",
    width: 142,
    height: 29,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: {
    fontSize: 13,
    color: "#000",
    fontFamily: "Nunito600",
    fontWeight: "bold",
  },
  catPic: {
    alignSelf: "center",
    backgroundColor: "red",
    width: 113,
    height: 113,
    borderRadius: 113,
    overflow: "hidden",
    marginTop: -60,
  },
});
