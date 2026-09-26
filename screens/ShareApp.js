import React, { useContext, useEffect, useState } from "react";
import { CloseIcon } from "native-base";
import {
  Alert,
  Modal,
  StyleSheet,
  Pressable,
  View,
  Text,
  Image,
  TurboModuleRegistry,
  Linking,
  Share,
} from "react-native";
import Colors from "../configs/colors";
import Header from "../components/Header";
import colors from "../configs/colors";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../context/AppContext";
import { useTranslation } from "react-i18next";
// import * as Sharing from 'expo-sharing';

const ShareApp = () => {
  const [modalVisible, setModalVisible] = useState(true);
  const navigation = useNavigation();
  const context = useContext(AppContext);
  const [sharetype, setSharetype] = useState("")
  const { dark, colors } = context;
  const { t } = useTranslation();

  React.useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      setModalVisible(true);
    });

    return unsubscribe;
  }, [navigation]);

  const submitShare =async() => {
    if(sharetype === ''){
      Alert.alert("Oops!","Please select an share type.")
      return
    }

    try {

      if(sharetype === 'whatsapp'){
        Linking.openURL('whatsapp://send?text="thank you"').then(res => {
          console.log(res);
        }).catch(err => {
          console.log('WA share err => ', err);
        })
      }
      if(sharetype === 'mail'){
        Linking.openURL('mailto:?subject=Invitation&body=Hi,\nThank you').then(res => {
          console.log(res);
        }).catch(err => {
          console.log('Mail share err => ', err);
        })
      }
      if(sharetype === 'message'){
        Linking.openURL('sms:?body=Hi,\nThank you').then(res => {
          console.log(res);
        }).catch(err => {
          console.log('Mail share err => ', err);
        })
      }
      // const result = await Share.share({
      //   message: "Thank you"
      // })

      // modalonof()

      // if(result.action === Share.sharedAction){
      //   if(result.activityType){
      //     console.log('shared activity of -', result.activityType);
      //   }else{
      //     console.log('shared....');
      //   }
      // }else if (result.action === Share.dismissedAction){
      //   console.log('dismiss...');
      // }

    } catch (error) {
      modalonof()
      console.log('share error - ', error);
    }
    
  }

  const modalonof = () => { 
    setModalVisible(false);
    navigation.goBack();
  };

  return (

    <View
      style={[
        styles.mastercontainer,
        { backgroundColor: dark ? colors.primary : colors.text },
      ]}
    >
      <Header
        leftIconName="menu-outline"
        headerStyle={{
          borderColor: "#E6E6E6",
          borderBottomWidth: 1,
          width: "100%",
          paddingTop: -10,
        }}
      />
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          // setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.mainView}>
          <View
            style={[
              styles.secondview,
              { backgroundColor: dark ? colors.primary : "#D9D9D9" },
            ]}
          >
            <View
              style={[
                styles.head,
                { backgroundColor: dark ? colors.primary : colors.text },
              ]}
            >
              <Text
                style={[
                  styles.sharing,
                  { color: dark ? colors.text : colors.primary },
                ]}
              >
                {t("Sharing is caring")}
              </Text>
              <Pressable
                onPress={() => {
                  modalonof();
                }}
              >
                <View
                  style={{
                    alignSelf: "flex-end",
                    marginRight: 12,
                  }}
                >
                  <CloseIcon
                    size={10}
                    color={dark ? colors.text : colors.primary}
                    style={{ height: 20, width: 20, marginTop: 7 }}
                  />
                </View>
              </Pressable>
            </View>

            <View style={styles.imgwraper}>
              <Pressable
                style={[
                  styles.imgcon,
                  {
                    backgroundColor: dark ? colors.primary : "#F6F6F6",
                    borderColor: "lightgrey",
                    borderWidth: (sharetype === 'whatsapp') ? 3 : 0,
                    borderColor: '#1fa3e5'
                  },
                ]}
                onPress={() => setSharetype("whatsapp")}
              >
                <Image
                  style={styles.imge}
                  source={require("../assets/what.png")}
                />
              </Pressable>
              <Pressable
                style={[
                  styles.imgcon,
                  {
                    backgroundColor: dark ? colors.primary : "#F6F6F6",
                    borderColor: "lightgrey",
                    borderWidth: (sharetype === 'mail') ? 3 : 0,
                    borderColor: '#1fa3e5'
                  },
                ]}
                onPress={() => setSharetype("mail")}
              >
                <Image
                  style={styles.imge}
                  source={require("../assets/mail.png")}
                />
              </Pressable>
              <Pressable
                style={[
                  styles.imgcon,
                  {
                    backgroundColor: dark ? colors.primary : "#F6F6F6",
                    borderColor: "lightgrey",
                    borderWidth: (sharetype === 'message') ? 3 : 0,
                    borderColor: '#1fa3e5'
                  },
                ]}
                onPress={() => setSharetype("message")}
              >
                <Image
                  style={styles.imge}
                  source={require("../assets/tele.png")}
                />
              </Pressable>
            </View>

            <View style={{ marginVertical: 10 }}>
              <Pressable onPress={submitShare} style={styles.pressableSubmit}>
                <Text style={styles.submit}>{t("Submit")}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>

  );
};
export default ShareApp;

const styles = StyleSheet.create({
  mastercontainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  imgcon: {
    backgroundColor: "#F6F6F6",
    marginTop: 10,
    width: "30%",
    height: 85,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "grey",
    alignItems: 'center',
    justifyContent: 'center'
  },

  headerText: {
    fontWeight: "700",
    fontSize: 16,
    lineHeight: 23,
    width: "50%",
    textAlign: "center",
  },
  navLinkItem: {
    flexDirection: "row",
    alignItems: "center",
    height: 41,
    marginVertical: 6,
    borderBottomWidth: 1,
    borderColor: Colors.lightGrey,
    paddingBottom: 8,
  },
  navLinkLogo: {
    resizeMode: "contain",
    height: 30,
    width: 30,
    marginLeft: 8,
  },
  navLinkText: {
    marginHorizontal: 6,
    fontSize: 18,
    color: "#000000",
  },
  imge: {
    width: 55,
    height: 55,
    alignSelf: "center",
  },
  pressableSubmit: {
    width: "95%",
    height: 42,
    backgroundColor: "#F6FA00",
    alignSelf: "center",
    borderRadius: 5,
    marginTop: "10%",
    alignItems: "center",
    justifyContent: "center",
  },
  submit: {
    textAlign: "center",
    fontSize: 17,
    fontFamily: "Nunito600",
  },
  mainView: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,.8)",
  },
  secondview: {
    height: "auto",
    width: "94%",
    backgroundColor: "#D9D9D9",
    alignSelf: "center",
    borderRadius: 15,
    // borderWidth: 1,
    borderColor: "#D9D9D9",
  },
  head: {
    flexDirection: "row",
    justifyContent: "space-between",
    height: 45,
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  sharing: {
    fontSize: 22,
    marginTop: 4,
    fontFamily: "Nunito600",
    marginLeft: 12,
  },
  imgwraper: {
    justifyContent: "space-between",
    flexDirection: "row",
    paddingLeft: 10,
    paddingRight: 10,
  },
});
