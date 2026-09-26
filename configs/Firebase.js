 import * as firebase from "firebase/app"
 import { initializeApp } from "firebase/app";
 import { getAnalytics } from "firebase/analytics";
//   TODO: Add SDKs for Firebase products that you want to use
//   https:firebase.google.com/docs/web/setup#available-libraries

//   Your web app's Firebase configuration
//   For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAT77qquXV66MDR4aXtQB4XV3F6kJTQYjs",
  authDomain: "cabpricedriver.firebaseapp.com",
  projectId: "cabpricedriver",
  storageBucket: "cabpricedriver.appspot.com",
  messagingSenderId: "189109013742",
  appId: "1:189109013742:web:1665e1fd4e8c91988b77ff",
  measurementId: "G-E03L9733G7"
};

//   Initialize Firebase
 const app = initializeApp(firebaseConfig);
 const analytics = getAnalytics(app);

 export default firebase;