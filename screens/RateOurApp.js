import { Text, View, StyleSheet } from "react-native";
import Header from "../components/Header";
import { useContext } from "react";
import AppContext from "../context/AppContext";

const RateOurApp = () => {

  const context = useContext(AppContext);
  const { dark, colors } = context;

  return (
    <View
      style={[
        styles.container,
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
      <View style={styles.contentBox}>
        <Text style={{ color: dark ? colors.text : colors.primary }}>
          Rate Our App
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  contentBox: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default RateOurApp;
