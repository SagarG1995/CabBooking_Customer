import React from "react";
import AppContext from "./AppContext";

const darkColors = {
  primary: "#272c32",
  text: "white",
}; 

export default class GlobalState extends React.Component {
  constructor(props) {
    super(props);
    // console.log(props.sound,".......props.sound..........");

    this.setToken = (data) => this.setState({ token: data });

    this.setIsDark = (data) => this.setState({ dark: data });

    this.setMobNumber = (data) => this.setState({ number: data });

    this.setUserId = (data) => this.setState({ user_id: data });

    this.setProfileData = (data) => this.setState({ profileData: data });

    this.setAppLanguage = (data) => this.setState({ appLanguage: data });

    this.setUserData = (data) => this.setState({ userData: data });

    this.unsetUserData = () => this.setState({ userData: null });

    this.setPickUpLat = (data) => this.setState({ pickUpLat: data });
    this.setPickUpLong = (data) => this.setState({ pickUpLong: data });
    this.setDestinationLat = (data) => this.setState({ destinationLat: data });
    this.setDestinationLong = (data) =>
      this.setState({ destinationLong: data });

    this.setPickUpLocation = (data) => {
      this.setState({ PickUpLocation: data });
    };

    this.setDestinationLocation = (data) => {
      // console.log('..................setdestinationLocation..........',data);
      this.setState({ destinationLocation: data });
    };

    this.setCurrentLocation = (data) => {
      this.setState({ currentLocation: data });
    };

    this.state = {
      colors: darkColors,
      dark: false,
      setIsDark: this.setIsDark,

      token: {},
      setToken: this.setToken,

      number: null,
      setMobNumber: this.setMobNumber,

      user_id: {},
      setUserId: this.setUserId,
			soundAlert: props.sound,

      profileData: {},
      setProfileData: this.setProfileData,

      appLanguage: "en",
      setAppLanguage: this.setAppLanguage,

      userData: this.props.userInfo,
      setUserData: this.setUserData,
      unsetUserData: this.unsetUserData,

      setPickUpLat: this.setPickUpLat,
      setPickUpLong: this.setPickUpLong,

      setDestinationLat: this.setDestinationLat,
      setDestinationLong: this.setDestinationLong,

      PickUpLocation: "",
      setPickUpLocation: this.setPickUpLocation,

      destinationLocation: "",
      setDestinationLocation: this.setDestinationLocation,

      currentLocation: "",
      setCurrentLocation: this.setCurrentLocation,
    };
  }

  render = () => {
    return (
      <AppContext.Provider value={this.state}>
        {this.props.children}
      </AppContext.Provider>
    );
  };
}
