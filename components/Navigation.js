import React, { Component } from "react";

import { NavigationContainer } from "@react-navigation/native";
import StackNavigation from "../navigators/stack-navigator/StackNavigation";
import LoginStack from "../navigators/stack-navigator/LoginStack";

import AsyncStorage from "@react-native-async-storage/async-storage";
import AppContext from "../context/AppContext";
import { fetchAccount } from "../services/ApiServices";

export default class Navigation extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoggedin: false,
    };
  }
  static contextType = AppContext;

  // componentDidMount() {
  //   // this.context.setPickUpLocation(this.props?.data[0]?.address);
  //   // this.context.setPickUpLat(this.props?.data[0]?.pickUpLat);
  //   // this.context.setPickUpLong(this.props?.data[0]?.pickUpLong);

  //   // this.context.setDestinationLocation(this.props?.data[1]?.address);
  //   // this.context.setDestinationLat(this.props?.data[1]?.DestinationLat);
  //   // this.context.setDestinationLong(this.props?.data[1]?.DestinationLong);
  // }
  async componentDidMount(){
    let user_data = await AsyncStorage.getItem("userData");
    if(user_data !== null || user_data !== undefined){
      user_data = JSON.parse(user_data)
    }
    const token = JSON.parse(await AsyncStorage.getItem("user_token"))

    await AsyncStorage.removeItem("dest_address")
    await AsyncStorage.removeItem("bid_price")

    this.context.setUserData(user_data)
    this.context.setToken(token)
    
    console.log('this.context.token navigator ==> ', this.context.token);
    
  }

  render() {
    return (
      <NavigationContainer>
        {this.context.userData ? <StackNavigation /> : <LoginStack />}
      </NavigationContainer>
    );
  }
}
