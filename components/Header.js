import React, { useContext } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  statusBarStyle,
} from "react-native";
import Colors from "../configs/colors";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../context/AppContext";

const Header = (props) => {
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const { dark, colors } = context;

 
  const toggleDrawer = () => navigation.openDrawer();
  const gotoBack = () => navigation.goBack();

  return (
    <>
      <StatusBar
        animated={true}
        backgroundColor={dark ? colors.primary : Colors.white}
        barStyle={dark ? "light-content" : "dark-content"}
      />

      <View
        style={[
          { width: "100%", borderColor: "#E8E8E8", alignItems: "center"},
        ]}
      >
        <View
          style={[
            styles.header,
            styles.shadowProp,
            props.headerPropStyle,
            {
              backgroundColor: dark ? colors.primary : colors.text,
              paddingTop: -10,
            },
          ]}
        >
          {props.leftIconName ? (
            <TouchableOpacity
              style={[
                styles.leftIconContainer,
                {
                  borderColor: dark ? colors.text : colors.primary,
                  backGroundColor: dark ? colors.primary : colors.text,
                  borderWidth: 0,
                },
              ]}
              onPress={props.leftIconName == "menu-outline" ? toggleDrawer : gotoBack}
            >
              <Ionicons
                name={props.leftIconName ?? "arrow-back"}
                size={32}
                color={dark ? colors.text : colors.primary}
              />
            </TouchableOpacity>
          ) : null}

          {props.title ? (
            <View style={styles.headerLeft}>
              <Text
                style={[
                  styles.headerLeftTitle,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {props.title}
              </Text>
              {props.subTitle ? (
                <Text
                  style={[
                    styles.headerLeftSubTitle,
                    { color: dark ? colors.text : colors.primary },
                  ]}
                >
                  {props.subTitle}
                </Text>
              ) : null}
            </View>
          ) : null}
          {props.rightIconName ? (
            <View
              style={{
                width: "100%",
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "space-evenly",
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                style={{ marginRight: -250 }}
              >
                {props.rightIconName}
              </TouchableOpacity>
            </View>
          ) : null}
          {props.rightTextName ? (
            <View
              style={{
                width: "100%",
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "space-evenly",
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                style={{ marginRight: -230 }}
                onPress={props.CanclePress}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "500",
                    color: dark ? colors.text : colors.primary,
                  }}
                >
                  {props.rightTextName}
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </View>
    </>
  );
};
export default Header;

const styles = StyleSheet.create({
  header: {
    width: "100%",
    height: 60,
    alignItems: "center",
    paddingHorizontal: 15,
    flexDirection: "row",
    backgroundColor: Colors.white,
    justifyContent: "space-between",
    paddingTop: "6%",
    paddingLeft: 10,
  },
  headerLeft: {
    // borderWidth: 1,
    width: "65%",
    paddingLeft: 10,
    alignItems: "center",
  },
  headerLeftTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.black,
  },
  headerLeftSubTitle: {
    // color: Colors.medium,
    fontSize: 15,
  },
  leftIconContainer: {
    // width: "10%",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 50,
    backGroundColor: "white",
  },
  shadowProp: {
    shadowColor: "black",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 8,
  },
});
