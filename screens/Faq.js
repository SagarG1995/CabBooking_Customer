import { View, Text, StyleSheet } from "react-native";
import React, { useContext, useEffect } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import Colors from "../configs/colors";
import { useState } from "react";
import Header from "../components/Header";
import { AccordionList } from "accordion-collapse-react-native";
import AppContext from "../context/AppContext";
import { CustomerFaq } from "../services/ApiServices";
import { readData, replaceGermanCharIfPresent } from "../utils/Utils";
import Loader from "../components/Loader";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

const Faq = (props) => {
  const context = useContext(AppContext);
  const { dark, colors } = context;
  const [isOpen, setIsOpen] = useState(false);
  const [SelectedItem, setSelectedItem] = useState(0);
  const [data, setData] = useState([]);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const { t } = useTranslation();

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      accessTokenFromAsyncStorage();
    });
    return unsubscribe;
  }, [navigation]);

  const accessTokenFromAsyncStorage = () => {
    setLoading(true);
    readData("user_token")
      .then((response) => {
        setToken(response);
        GetCustomerFaqData(response);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  const GetCustomerFaqData = (acc_token) => {
    CustomerFaq(acc_token)
      .then((res) => {
        if (res.status === true) {
          setData(res.data);
        }
      })
      .catch((err) => {
        console.log("errorrrrrrrrrrrrrrrrrr.....", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const head = (item) => {
    console.log(item);
    return (
      <View
        style={[
          styles.listHeader,
          {
            borderWidth: 0,
            backgroundColor: dark ? colors.primary : colors.text,
          },
        ]}
      >
        <Text
          style={[
            styles.listHeaderText,
            { color: dark ? colors.text : colors.primary },
          ]}
        >
          {item.question}
        </Text>
        <MaterialIcons
          name={item.id == SelectedItem ? "keyboard-arrow-down" : "keyboard-arrow-right"}
          size={32}
          color={dark ? colors.text : "rgba(118, 118, 118, 0.5)"}
        />
      </View>
    );
  };

  const body = (item) => {
    return (
      <View
        style={[
          styles.listBody,
          {
            backgroundColor: dark ? colors.primary : colors.text,
            borderWidth: 0,
          },
        ]}
      >
        <Text
          style={[
            styles.listBodyText,
            { color: dark ? colors.text : colors.primary },
          ]}
        >
          {replaceGermanCharIfPresent(item.answer)}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={[
        styles.mastercontainer,
        { backgroundColor: dark ? colors.primary : colors.text },
      ]}
    >
      <Header leftIconName="menu-outline" />
      <Text
        style={[
          styles.title,
          {
            color: dark ? colors.text : colors.primary,
            backgroundColor: dark ? colors.primary : colors.text,
          },
        ]}
      >
        {t("Customer FAQ")}
      </Text>
      <View
        style={[
          styles.container,
          { backgroundColor: dark ? colors.primary : colors.text },
        ]}
      >
        <Loader isLoading={loading} />
        <AccordionList
          onToggle={(isExpanded) => setSelectedItem(isExpanded)}
          list={data}
          header={head}
          body={body}
          keyExtractor={(item) => `${item.id}`}
        />
      </View>
    </View>
  );
};

export default Faq;

const styles = StyleSheet.create({
  mastercontainer: {
    flex: 1,
    // justifyContent:"center",
    backgroundColor: Colors.white,
  },
  container: {
    width: "94%",
    alignSelf: "center",
  },

  title: {
    fontSize: 22,
    fontFamily: "Nunito700",
    lineHeight: 46.7,
    width: "100%",
    paddingLeft: "5%",
    height: 50,
    marginTop: 30,
  },
  listHeader: {
    width: "100%",
    borderColor: Colors.grey,
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  listHeaderText: {
    fontSize: 14,
    lineHeight: 28.02,
    fontFamily: "Raleway600",
  },
  listBody: {
    width: "100%",
    borderColor: Colors.grey,
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
    // marginHorizontal: 8,
  },
  listBodyText: {
    fontSize: 12,
    lineHeight: 13.81,
    textAlign: "justify",
    fontFamily: "Raleway600",
  },
});
