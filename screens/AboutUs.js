import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  Dimensions,
  ScrollView,
  FlatList,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import colors from "../configs/colors";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AppContext from "../context/AppContext";
import { CustomerAboutUs } from "../services/ApiServices";
import Loader from "../components/Loader";
import { useTranslation } from "react-i18next";
import RenderHtml from "react-native-render-html";
import { useWindowDimensions } from 'react-native';
import { replaceGermanCharIfPresent } from "../utils/Utils";
import WebView from "react-native-webview";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

const AboutUs = () => {
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const { width } = useWindowDimensions();

  useEffect(() => {
    getAbout_Us();
  }, []);

  const getAbout_Us = () => {
    setLoading(true);
    CustomerAboutUs()
      .then((res) => {
        //  console.log("about us..........", res);
        if (res.status === true) {
          setData(res.data);
        }
      })
      .catch((err) => {
        console.log("errrrrrrrrrrrrrr.......", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <SafeAreaView style={Styles.container}>
      <View
        style={{
          flex: 1,
          alignItems: "center",
          backgroundColor: dark ? colors.primary : colors.text,
        }}
      >
        <Header leftIconName="arrow-back" />
        <View style={Styles.heading}>
          <Text
            style={[
              Styles.about,
              { color: dark ? colors.text : colors.primary },
            ]}
          >
            {t("About Us")}
          </Text>
        </View>
        <Loader isLoading={loading} />
        <FlatList
          style={{ backgroundColor: dark ? colors.primary : colors.text }}
          data={data}
          renderItem={(item) => {
            // console.log("item................", item);
            return (
              <View style={{ paddingHorizontal: 10 }}>
                {/* <Text
                  style={[
                    Styles.listHeaderText,
                    { color: dark ? colors.text : colors.primary },
                  ]}
                >
                  {item.item.key}
                </Text> */}
                <Text
                  style={[
                    Styles.listBodyText,
                    { color: dark ? colors.text : colors.primary },
                  ]}
                >
                  {replaceGermanCharIfPresent(item.item.value)}
                </Text>
              </View>
              // <RenderHtml contentWidth={width} source={{html: item.item.value}} />
            );
          }}
        />
      </View>
    </SafeAreaView>
    // <>
    //   <Header leftIconName="arrow-back" />
    //   <Loader isLoading={loading} />
    //   <WebView
    //     source={{ html: data.value }}
    //     style={[
    //       Styles.container,
    //       { backgroundColor: dark ? colors.primary : colors.text },
    //     ]}
    //   />
    // </>
  );
};

export default AboutUs;

const Styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heading: {
    width: "100%",
    height: 38,
    left: 20,
    top: 20,
    marginBottom: 40,
  },
  about: {
    fontFamily: "Nunito700",
    fontStyle: "normal",
    fontSize: 24,
    flexDirection: "row",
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
