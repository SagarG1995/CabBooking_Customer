import AsyncStorage from "@react-native-async-storage/async-storage";
import * as mime from "react-native-mime-types";

export const readData = async (key) => {
  try {
    let rawData = await AsyncStorage.getItem(key);
    return rawData !== null ? JSON.parse(rawData) : null;
  } catch (e) {
    throw new Error("failed to retrieve data from storage");
  }
};

export const writeData = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    throw new Error("failed to write data in storage - ",key);
  }
};

export const clearUserData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    throw new Error("failed to remove data from device");
  }
};

export const getFileData = (obj = {}) => {
  let uri = obj.uri;

  let arr = uri.split("/");
  let fileName = arr[arr.length - 1];

  return {
    uri: uri,
    name: fileName,
    type: mime.lookup(fileName),
  };
};

export function replaceGermanCharIfPresent(string) {
  return string
    .replace(/<[^>]*>?/gm, "")
    .replace(/&auml;/g, "ä")
    .replace(/&Auml;/g, "Ä")
    .replace(/&euml;/g, "ë")
    .replace(/&Euml;/g, "Ë")
    .replace(/&Iuml;/g, "Ï")
    .replace(/&iuml;/g, "ï")
    .replace(/&Ouml;/g, "Ö")
    .replace(/&ouml;/g, "ö")
    .replace(/&Uuml;/g, "Ü")
    .replace(/&uuml;/g, "ü")
    .replace(/&#159;/g, "Ÿ")
    .replace(/&yuml;/g, "ÿ")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&nbsp;/g, " ")
    .replace(/&lsquo;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&ndash;/g, "-")
    .replace(/&quot;/g, "")
    .replace(/&amp;/g, "&");
}

export function replaceNumberFromString(string) {
  return string
  .replace(/[^a-z A-Z0-9]+/g, "")
}
export function replaceMobileNumber(string) {
  return string
  .replace(/\D/g, "")
}

export const capitalize = (s) => {
  if(!s){
    return null;
  }
  let str = s && s.toLowerCase();
  return str[0].toUpperCase() + str.slice(1);
};
