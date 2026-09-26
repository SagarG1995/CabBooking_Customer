import { View, Text, Image, StyleSheet } from "react-native";
import React from "react";

const SplashScreen = () => {
  return (
   
    <View style={styles.container}>
      <View style={[styles.imageContainer, styles.boxWithShadow]}>
        <Image
          style={styles.tinyLogo}
          source={require("../assets/home.png")}
          borderRadius={35}
        />
      </View>
      <View style={{width:"100%", height:"50%"}}>
        <Text style={styles.textCont}>Price you decide</Text>
      </View>
    </View>
    
   
  );
};
const styles = StyleSheet.create({
  
  container: {
    flex:1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  tinyLogo: {
    width: 250,
    height: 180,
    position:"absolute",
    top:"20%"
  },
  
  imageContainer: {
    width: "90%",
    height: "54%",
    // borderWidth:1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    top:"10%",
    borderRadius:47.39,
  },
  textCont: {
    fontFamily: "Nunito",
    fontSize: 27,
    textAlign: "center",
    fontWeight: "800",
    alignSelf:"center",
     position:'absolute',
     bottom: "25%",
    fontStyle: "italic"
  },
});
export default SplashScreen;
