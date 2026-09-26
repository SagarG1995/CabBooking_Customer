import React from "react";

const darkColors = {
  primary: "#272c32",
  text: "white",
};

export default React.createContext({
  color: darkColors,
  dark: false,
  setIsDark: (data) => {},
  token: null,
  setToken: (data) => {},
  user_id: null,
  setUserId: () => {},
  number: null,
  setMobNumber: (data) => {},
  profileData: null,
  setProfileData: (data) => {},
  appLanguage: "",
  setAppLanguage: (data) => {},
  userData: null,
  setUserData: (data) => {},
  unsetUserData: () => {},
  pickUpLat: null,
  setPickUpLat: (data) => {},
  pickUpLong: null,
  setPickUpLong: (data) => {},
  destinationLat: null,
  setDestinationLat: (data) => {},
  destinationLong: null,
  setDestinationLong: (data) => {},
  PickUpLocation: "",
  setPickUpLocation: (data) => {},
  destinationLocation: "",
  setDestinationLocation: (data) => {},
  currentLocation: "",
  setCurrentLocation: (data) => {},
});
