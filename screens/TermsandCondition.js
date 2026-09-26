import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Dimensions
  } from "react-native";
  import React, { useContext, useEffect, useState } from "react";
  import { useNavigation } from "@react-navigation/native";
  import Header from "../components/Header";
  import AppContext from "../context/AppContext";
  import { CustomerTermsCondition } from "../services/ApiServices";
  import Loader from "../components/Loader";
  import { useTranslation } from "react-i18next";
  import { replaceGermanCharIfPresent } from "../utils/Utils";
  
  const TermsandCondition = (props) => {
    const navigation = useNavigation();
    const context = useContext(AppContext);
    const { dark, colors } = context;
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation();
  
    useEffect(() => {
      getTerm_Conditions();
    }, []);
  
    const getTerm_Conditions = () => {
      setLoading(true);
      CustomerTermsCondition()
        .then((res) => {
          setData(res.data);
        })
        .catch((err) => {
          console.log("errrrrrrrrrrrrrr.......", err);
        })
        .finally(() => {
          setLoading(false);
        });
    };
  
    return (
      <View
        style={[
          styles.mastercontainer,
          { backgroundColor: dark ? colors.primary : colors.text },
        ]}
      >
        <View
          style={{
            backgroundColor: dark ? colors.primary : colors.text,
          }}
        >
          <Header leftIconName="arrow-back" />
          <Text
            style={[styles.title, { color: dark ? colors.text : colors.primary }]}
          >
            {t("Terms & Conditions")}
          </Text>
          <Loader isLoading = {loading} />
          <FlatList
            style={{ backgroundColor: dark ? colors.primary : colors.text , marginBottom : 50}}
            data={data}
            renderItem={(item) => {
              // console.log("item................", item);
              return (
                <View style={{ paddingHorizontal: 10 }}>
                  {/* <Text
                    style={[
                      styles.listHeaderText,
                      { color: dark ? colors.text : colors.primary },
                    ]}
                  >
                    {item.item.key}
                  </Text> */}
                  <Text
                    style={[
                      styles.listBodyText,
                      { color: dark ? colors.text : colors.primary },
                    ]}
                  >
                    {replaceGermanCharIfPresent(item.item.value)}
                  </Text>
                </View>
                );
              }}
          />
        </View>
      </View>
  
      // <>
      //   <Header leftIconName="arrow-back" />
      //   <Loader isLoading={loading} />
      //   <WebView
      //     source={{ html: data.value }}
      //     style={[
      //       styles.mastercontainer,
      //       { backgroundColor: dark ? colors.primary : colors.text },
      //     ]}
      //   />
      // </>
    );
  };
  
  export default TermsandCondition;
  
  const windowheight = Dimensions.get("screen").height;
  const windowwidth = Dimensions.get("window").width;
  
  const styles = StyleSheet.create({
    mastercontainer: {
      flex: 1,
      // margin : 10
    },
    headerContainer: {
      width: "100%",
      height: 60,
      justifyContent: "center",
      borderColor: "lightgrey",
      paddingLeft: 10,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.5,
      shadowRadius: 2,
      elevation: 10,
    },
    title: {
      fontSize: 24,
      // lineHeight: 22.8,
      paddingVertical: 20,
      fontFamily: "Nunito700",
      marginLeft: 10,
    },
    listHeaderText: {
      fontSize: 19,
      fontFamily: "Nunito600",
      lineHeight: 25.02,
      textAlign: "justify",
      marginBottom: 6,
    },
    listBodyText: {
      fontSize: 14,
      fontFamily: "Nunito500",
      lineHeight: 21.81,
      textAlign: "justify",
      marginBottom: 12,
    },
  });
  