export default {
  // BASE_URL: "http://ehostingguru.com/stage/ypc/ycab/ypc4/public",
  BASE_URL: "https://ehostingguru.com/stage/ypc-api/public", 
  SUCCESS_TYPE: "success",
  FAILURE_TYPE: "failure",
  GOOGLE_MAPS_API_KEY: "AIzaSyAHG9wJDJThFRp7aZdG9O2LMRvSRXjjois",
  socketEndpoint: "https://ypc-realtime-booking.onrender.com/"
};

export function ToFormData(obj) {
  let formdata = new FormData();
  for (let key in obj) {
    formdata.append(key, obj[key]);
  }
  return formdata;
}

export function BuildSeachParams(obj) {
  let searchParams = new URLSearchParams(obj);

  return searchParams.toString();
}
