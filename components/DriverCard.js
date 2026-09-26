import { View, Text, StyleSheet, Dimensions, Image } from "react-native";
import React, { useState } from "react";
import ButtonCom from "./ButtonCom";
import CardProgressBar from "./CardProgressBar";
import { useTranslation } from "react-i18next";

const windowHeight = Dimensions.get("window").height;
const windowwidth = Dimensions.get("window").width;

const DriverCard = (props) => {
  const [show, setShow] = useState(true);
  const { t } = useTranslation();

  console.log(props.data?.fare,"----------DriverCard-------------");
  const handleCardPop = (id) => {};

  return (
    <>
      {/* {show ? ( */}
      <View
        style={{
          marginLeft: 8,
          marginRight: 8,
          backgroundColor: "#fff",
          marginTop: 10,
          borderRadius: 10,
        }}
      >
        <CardProgressBar
          key={props.data.customer_id}
          onCardPop={(ab) => {
            // setShow(ab)
            props.eraseData();
          }}
          data={props.data}
        />

        <View style={[styles.innerList]}>
          <View style={{ width: "23%", alignItems: "center" }}>
            <Image
              style={styles.image}
              // source={props.data?.driverData.image}
              source={require("../assets/driver.png")}
            />
          </View>

          <View style={{ width: "75%", paddingLeft: 6 }}>
            <View style={styles.titleSection}>
              <Text numberOfLines={1} style={styles.titleNamedark}>
                {t("Name :")} <Text>{props.data?.driver.driverFirstName}</Text>
              </Text>
            </View>

            <View style={styles.titleSection}>
              {/* <Text numberOfLines={1} style={styles.titleNamedark}>
                  <Text>{"Driver Accepted your bid price"}</Text>
                </Text> */}
              <Text numberOfLines={1} style={styles.titleNamedark}>
                {t("Price :")} <Text>{props.data?.fare}</Text>
              </Text>
            </View>

            <View style={styles.titleSection}>
              <Text numberOfLines={1} style={styles.titleNamedark}>
                {t("Vehicle Model :")}{" "}
                <Text>{props.data?.driver?.driverVehicleModel}</Text>
              </Text>
            </View>

            {/* <View style={styles.titleSection}>
                <Text numberOfLines={1} style={styles.titleNamedark}>
                  {t("Vehicle Model :")}{" "}
                  <Text>
                    {props.data?.driverData?.model +
                      " (" +
                      props.data?.service_type +
                      ")"}
                  </Text>
                </Text>
              </View> */}

            <View style={styles.titleSection}>
              <Text numberOfLines={1} style={styles.titleNamedark}>
                {t("Pick up Location :")}{" "}
                <Text>{props.data?.source?.address}</Text>
              </Text>
            </View>

            <View style={styles.titleSection}>
              <Text numberOfLines={1} style={styles.titleNamedark}>
                {t("Drop Location :")} <Text>{props.data?.dest?.address}</Text>
              </Text>
            </View>

            <View
              style={{
                marginTop: 12,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 10,
              }}
            >
              <ButtonCom
                buttonColor="#F6FA00"
                titleColor="black"
                title={t("Accept")}
                buttonStyle={{
                  height: 25,
                  width: 87,
                  borderRadius: 3,
                  paddingVertical: 4,
                }}
                textStyle={{ fontSize: 10, fontFamily: "Nunito700" }}
                onPress={() => props.onAccept(props.data)}
              />

              <ButtonCom
                buttonColor="#E7E7E7"
                titleColor="red"
                title={t("Cancel")}
                buttonStyle={{
                  height: 25,
                  width: 87,
                  borderRadius: 3,
                  marginLeft: 10,
                  paddingVertical: 4,
                }}
                textStyle={{ fontSize: 10, fontFamily: "Nunito700" }}
                onPress={() =>
                  // console.log("I am 2nd button")
                  props.eraseData()
                }
              />
            </View>
          </View>
        </View>
      </View>
      {/* ) : null} */}
    </>
  );
};

export default DriverCard;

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
    // borderRadius: 10,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
  },
  image: {
    width: 70,
    height: 70,
    alignItems: "center",
    borderRadius: 50,
    backgroundColor: "green",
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
