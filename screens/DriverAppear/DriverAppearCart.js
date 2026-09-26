// Created By - sharad yadav //

import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
} from "react-native";
import { Modal, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import Header from "../../components/Header";
import ButtonCom from "./ButtonCom";
import * as Progress from "react-native-progress";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../../context/AppContext";
import { useTranslation } from "react-i18next";
const windowHeight = Dimensions.get("window").height;
const windowWidth = Dimensions.get("window").width;

const DriverAppearCart = (props) => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const context = useContext(AppContext);
  const { dark, colors } = context;

  const {t} = useTranslation();

  return (
      <View
        style={[
          styles.mainContainer,
          { backgroundColor: dark ? "#121212" : "rgba(30, 30, 30, 0.7)" },
        ]}
      >
      <Header
        leftIconName="menu-outline"
        rightTextName={t("Cancel")}
        CanclePress={() => navigation.goBack()}
  
      />
        <View
          style={{
            width: "100%",
            height: "100%",
            paddingBottom: "25%",
            top: 15,
          }}
        >
          <FlatList
            data={props.data}
            renderItem={({ item }) => (
              <View style={{ alignItems: "center", marginBottom: -20 }}>
                <View
                  style={{
                    alignItems: "center",
                    width: "94%",
                    borderTopLeftRadius: 0,
                    padding: 0.8,
                  }}
                >
                  <Progress.Bar
                    progress={0.6}
                    width={400}
                    borderColor="transparent"
                    color="#F6FA00"
                    height={4}
                    style={{
                      position: "absolute",
                      top: 14.5,
                      left: 0,
                      zIndex: 99,
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 5,
                      backgroundColor: "transparent",
                    }}
                  />
                  <View
                    style={[
                      styles.innerList,
                      styles.boxWithShadow,
                      {
                        marginHorizontal: 1,
                        marginVertical: 15,
                        paddingBottom: 10,
                        paddingTop: 10,
                        position: "relative",
                        backgroundColor: dark ? colors.primary : colors.text,
                        // borderWidth:1,
                        // borderColor:"white"
                      },
                    ]}
                  >
                    <View style={{ width: "23%", alignItems: "center" }}>
                      <Image style={styles.image} source={item.image} />
                    </View>
                    <View style={{ width: "75%", paddingLeft: 6 }}>
                      <View style={styles.titleSection}>
                        <Text
                          numberOfLines={1}
                          style={[
                            styles.titleName,
                            {
                              color: dark ? colors.text : colors.primary,
                              fontFamily: "Nunito700",
                            },
                          ]}
                        >
                          {t("Name")} : {t(item.title)}
                        </Text>
                        <Text
                          style={[
                            styles.priceText,
                            {
                              color: dark ? colors.text : colors.primary,
                              fontFamily: "Nunito700",
                            },
                          ]}
                        >
                          ₹{item.price}
                        </Text>
                      </View>

                      <View style={styles.titleSection}>
                        <Text
                          style={[
                            styles.titleName2,
                            {
                              color: dark ? colors.text : colors.primary,
                              fontFamily: "Nunito600",
                            },
                          ]}
                        >
                          {t("Vehicle Model")} : {item.Model}
                        </Text>
                        <Text
                          style={[
                            styles.time,
                            {
                              color: dark ? colors.text : colors.primary,
                              fontFamily: "Nunito600",
                            },
                          ]}
                        >
                          {item.time} {t("Min")}.
                        </Text>
                      </View>

                      <View style={styles.titleSection}>
                        <Text
                          style={[
                            styles.titleName2,
                            {
                              color: dark ? colors.text : colors.primary,
                              fontFamily: "Nunito600",
                            },
                          ]}
                        >
                          {t("Rating")} : {item.Rating}
                        </Text>
                        <View style={styles.Icon}>
                          <Ionicons
                            name="star-sharp"
                            size={13}
                            color="orange"
                          />
                          <Ionicons
                            name="star-sharp"
                            size={13}
                            color="orange"
                          />
                          <Ionicons
                            name="star-sharp"
                            size={13}
                            color="orange"
                          />
                          <Ionicons
                            name="star-sharp"
                            size={13}
                            color="orange"
                          />
                          <Ionicons
                            name="star-outline"
                            size={13}
                            color="orange"
                          />
                          <Text
                            style={{
                              fontWeight: "500",
                              fontSize: 11,
                              color: dark ? colors.text : colors.primary,
                            }}
                          >
                            (4.5)
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          width: "100%",
                          flexDirection: "row",
                          justifyContent: "flex-end",
                          paddingVerticle: 10,
                          marginTop: "5%",
                        }}
                      >
                        <ButtonCom
                          buttonColor="#E7E7E7"
                          titleColor="red"
                          title={t("Cancel")}
                          buttonStyle={{
                            width: "30%",
                            borderRadius: 3,
                            marginTop: "-2%",
                            paddingVertical: 4,
                            marginRight: 8,
                          }}
                          textStyle={{ fontSize: 12, fontFamily: "Raleway700" }}
                          onPress={() => console.log("I am the third button")}
                        />
                        <ButtonCom
                          buttonColor="#F6FA00"
                          titleColor="black"
                          title={t("Accept")}
                          buttonStyle={{
                            width: "30%",
                            borderRadius: 3,
                            marginTop: "-2%",
                            paddingVertical: 4,
                          }}
                          textStyle={{ fontSize: 12, fontFamily: "Raleway700" }}
                          onPress={() =>
                            navigation.navigate("CusDriverDetails")
                          }
                        />
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            )}
            keyExtractor={(item) => item.id}
          />
        </View>
      </View>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    width: windowWidth,
    height: windowHeight,
  },
  boxWithShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  innerList: {
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: "white",
    width: "100%",
    shadowColor: "1px",
    borderRadius: 5,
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
  },
  titleName: {
    fontSize: 12,
    color: "black",
  },
  titleName2: {
    fontSize: 11,
    color: "black",
  },
  Icon: {
    width: 100,
    flexDirection: "row",
    marginRight: "50%",
    justifyContent: "space-between",
  },
  bottomSection: {
    width: 265,
  },
  priceText: {
    fontSize: 14,
    color: "black",
  },
  time: {
    fontSize: 10,
    color: "black",
    fontWeight: "600",
  },
});
export default DriverAppearCart;
