import React from "react";
import { View, StyleSheet, ActivityIndicator, Modal } from "react-native";
import Colors from "../configs/colors";

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.6)",
  },
  modalBody: {
    alignItems: "center",
  },
  loadingText: {
    color: "tomato",
    opacity: 0.9,
    fontSize: 14,
    marginTop: 10,
  },
});

const Loader = (props) => (
  <Modal
    animationType="fade"
    transparent={true}
    statusBarTranslucent={true}
    visible={props.isLoading}
  >
    <View style={styles.modalContainer}>
      <View style={styles.modalBody}>
        <ActivityIndicator size="large" color={Colors.green} />
      </View>
    </View>
  </Modal>
);

export default Loader;
