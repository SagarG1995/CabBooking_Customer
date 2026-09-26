import React from "react";
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  Image,
  Dimensions,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import SelectDropdown from "react-native-select-dropdown";

import Colors from "../configs/colors";
import AppContext from "../context/AppContext";

import KeyboardAvoidingView from "react-native/Libraries/Components/Keyboard/KeyboardAvoidingView";

import RBSheet from "react-native-raw-bottom-sheet";

import { useNavigation } from "@react-navigation/native";
import { AntDesign,Entypo } from "@expo/vector-icons";
import Header from "../components/Header";
import { Ionicons } from "@expo/vector-icons";
import { SimpleLineIcons } from "@expo/vector-icons";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

export default class CusDrivercancel extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      text: [],
    };
  }

  componentDidMount = () => {
    this[RBSheet + 1].open();
    // console.log("........................", this.context);
  };

  render = () => {
    const reason = [
      "1.driver not came at time",
      "2.charges are copatable",
      "3.rude bhaviour",
    ];
    const iconbutton = () => {
      return <AntDesign name="down" size={20} color="black" />;
    };

    return (
      <KeyboardAvoidingView
        style={[
          styles.container,
          {
            backgroundColor: "white",
          },
        ]}
      >
      <Header leftIconName="menu-outline" headerStyle={{width:"100%",borderWidth:1, borderColor:"#DCDCDC"}} />
        <ImageBackground
          source={{ uri: "https://i.stack.imgur.com/gtiI7.gif" }}
          style={{ height: "100%", width: windowwidth }}
        ></ImageBackground>
        <View>
          <RBSheet
            ref={(ref) => {
              this[RBSheet + 1] = ref;
            }}
            enablePanDownToClose={true}
            height={320}
            openDuration={250}
            customStyles={{
              container: {
                // justifyContent: "center",
                backgroundColor: "white",
                borderTopLeftRadius: 40,
                borderTopRightRadius: 40,
              },
            }}
          >
            <View style={styles.buttomcontainer}>
              <View style={{ backgroundColor: "#00000", alignItems: "center" }}>
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "500",
                    lineHeight: 42,
                    color: "white"
                  }}
                >
                  {" "}
                  Reason for Driver Cancel
                </Text>
              </View>

              <View style={{ marginTop: 5,}}>
                <SimpleLineIcons
                  name="user"
                  size={20}
                  color={"white"}
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    zIndex: 99999,
                    
                  }}
                />
                <SelectDropdown
                  buttonStyle={{
                    width: "100%",
                    borderRadius: 5,
                    borderWidth:1,
                    borderColor:"white",
                    height: windowheight / 20,
                    backgroundColor:"#D9D9D9",
                  }}
                  dropdownStyle={{
                    padding: 8,
                  }}
                  renderDropdownIcon={iconbutton}
                  dropdownIconPosition="right"
                  data={reason}
                  onSelect={(selectedItem, index) => {
                    console.log(selectedItem, index);
                  }}
                  buttonTextAfterSelection={(selectedItem, index) => {
                    return selectedItem;
                  }}
                  rowTextForSelection={(item, index) => {
                    return item;
                  }}
                  defaultButtonText="Select reason to cancel driver"
                  buttonTextStyle={{
                    fontSize: 14,
                    fontWeight: "500",
                    textAlign: "left",
                    paddingLeft: 20,
                    color: "#1E1E1E",
                  }}
                ></SelectDropdown>
              </View>
              <View style={{ borderWidth: 1,borderColor:"white", borderRadius:5, marginTop:5 }}>
                <Entypo name="message" size={24} color={"white"}
                style={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  zIndex: 999999,
                }}
                 />
                <TextInput
                  style={{
                    bordercolor: "black",
                    width: "100%",
                    height: 130,
                    backgroundColor:"#D9D9D9",
                    borderRadius: 5,
                    borderWidth:1,
                    borderColor:"#D9D9D9",
                    marginTop: 5,
                    paddingTop:8,
                    paddingLeft:40,
                    textAlignVertical: "top",
                    color: "white"
                  }}
                  multiline
                  numberOfLines={6}
                  placeholder="Write your Reason....."
                  paddingLeft={35}
                />
              </View>
              {/* <View> */}
              <TouchableOpacity
                style={{
                  backgroundColor: "#F6FA00",
                  borderRadius: 5,
                  alignItems: "center",
                  height: windowheight / 18,
                  marginTop: 10,
                }}
                onPress={() => console.log("confirm")}
              >
                <Text
                  style={{
                    alignSelf: "center",
                    padding: 10,
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  Confirm Cancellation
                </Text>
              </TouchableOpacity>
              {/* </View> */}
            </View>
          </RBSheet>
        </View>
      </KeyboardAvoidingView>
    );
  };
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    height: windowheight,
    // padding: 15
  },
  buttomcontainer: {
    padding: 12,
  },
});
