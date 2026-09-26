import React, { useContext, useEffect, useState } from "react";
import GlobalState from "./context/GlobalState";
import Navigation from "./components/Navigation";
import { NativeBaseProvider } from "native-base";
import * as Font from "expo-font";
import AppLoading from "expo-app-loading";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { readData } from "./utils/Utils";
import ErrorBoundary from "react-native-error-boundary";
import socket from "./configs/SocketManager";
import AppContext from "./context/AppContext";
import { Audio, INTERRUPTION_MODE_ANDROID_DO_NOT_MIX } from 'expo-av';


const App = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState("");
  const [context_data, setContext_data] = useState([]);
  const context = useContext(AppContext);
  const [sound,setSound] = useState('')

  const loadFontAssync = async () => {
    /* loadAsync return true  || error */
    await Font.loadAsync({
      Nunito200: require("./assets/fonts/Nunito/static/Nunito-ExtraLight.ttf"),
      Nunito300: require("./assets/fonts/Nunito/static/Nunito-Light.ttf"),
      Nunito400: require("./assets/fonts/Nunito/static/Nunito-Regular.ttf"),
      Nunito500: require("./assets/fonts/Nunito/static/Nunito-Medium.ttf"),
      Nunito600: require("./assets/fonts/Nunito/static/Nunito-SemiBold.ttf"),
      Nunito700: require("./assets/fonts/Nunito/static/Nunito-Bold.ttf"),
      Nunito800: require("./assets/fonts/Nunito/static/Nunito-ExtraBold.ttf"),
      Nunito900: require("./assets/fonts/Nunito/static/Nunito-Black.ttf"),
      //
      Raleway200: require("./assets/fonts/Raleway/static/Raleway-ExtraLight.ttf"),
      Raleway300: require("./assets/fonts/Raleway/static/Raleway-Light.ttf"),
      Raleway400: require("./assets/fonts/Raleway/static/Raleway-Regular.ttf"),
      Raleway500: require("./assets/fonts/Raleway/static/Raleway-Medium.ttf"),
      Raleway600: require("./assets/fonts/Raleway/static/Raleway-SemiBold.ttf"),
      Raleway700: require("./assets/fonts/Raleway/static/Raleway-Bold.ttf"),
      Raleway800: require("./assets/fonts/Raleway/static/Raleway-ExtraBold.ttf"),
      //
      Inter200: require("./assets/fonts/Inter/static/Inter-ExtraLight.ttf"),
      Inter300: require("./assets/fonts/Inter/static/Inter-Light.ttf"),
      Inter400: require("./assets/fonts/Inter/static/Inter-Regular.ttf"),
      Inter500: require("./assets/fonts/Inter/static/Inter-Medium.ttf"),
      Inter600: require("./assets/fonts/Inter/static/Inter-SemiBold.ttf"),
      Inter700: require("./assets/fonts/Inter/static/Inter-Bold.ttf"),
      Inter800: require("./assets/fonts/Inter/static/Inter-ExtraBold.ttf"),
    });
    setLoading(true);
  };

  useEffect(() => {
    UserdataAddToContext();
    // UserPickUpDetails();
    // UserDestinationDetails();
    loadSound()
  }, []);

  // useEffect(() => {
  //   socket.on("connect", () => {
  //     console.log("Connected to the server");
  //     console.log("socket id", socket.id);
  //   });
  //   socket.on("disconnect", () => {
  //     console.log("Disconnected from server");
  //   });

  //   return () => {
  //     socket.disconnect();
  //   };
  // }, []);

  const UserdataAddToContext = () => {
    readData("userData")
      .then((response) => {
        setData(response);
        console.log(response,"........userData............");
        loadFontAssync();
      })
      .catch((error) => {
        loadFontAssync();
      });
  };

  const loadSound = async () => {
		Audio.setAudioModeAsync({
			allowsRecordingIOS: false,
			staysActiveInBackground: true,
			playsInSilentModeIOS: true,
			shouldDuckAndroid: true,
			playThroughEarpieceAndroid: false,
			useNativeControls: false
		});

		const { sound } = await Audio.Sound.createAsync(require('./assets/sound/car_horn_gap.wav'));
		sound.setIsLoopingAsync(true);
    setSound(sound)
	}

  const UserPickUpDetails = () => {
    readData("userPickUpDetails")
      .then((response) => {
        if (response) {
          let data = {
            address: response?.address,
            pickUpLat: response?.pickUpLat,
            pickUpLong: response?.pickUpLong,
          };
          context_data.push(data);
        }
      })
      .catch((error) => {
        console.log(error.errors);
      });
  };

  const UserDestinationDetails = () => {
    readData("userDestinationDetails")
      .then((response) => {
        let data = {
          address: response.destinationAddress,
          DestinationLat: response.DestinationLat,
          DestinationLong: response.DestinationLong,
        };
        context_data.push(data);
      })
      .catch((error) => {
        console.log(error.errors);
      });
  };

  if (!loading) {
    return <AppLoading />;
  }
  return (
    <I18nextProvider i18n={i18n}>
      <NativeBaseProvider>
        <ErrorBoundary>
          <GlobalState userInfo={data} sound={sound}>
            <Navigation data={context_data} />
          </GlobalState>
        </ErrorBoundary>
      </NativeBaseProvider>
    </I18nextProvider>
  );
};

export default App;
