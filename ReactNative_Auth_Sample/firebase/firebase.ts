import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, Auth} from "firebase/auth"
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyDKjP_ifSS7eqM-dH7XNG5oV5KG6NNVs-Y",
    authDomain: "authentication-sample-e5b52.firebaseapp.com",
    projectId: "authentication-sample-e5b52",
    storageBucket: "authentication-sample-e5b52.firebasestorage.app",
    messagingSenderId: "83890686118",
    appId: "1:83890686118:web:386d37f98c064a5f194c67",
    measurementId: "G-43RDVC6TV8"
};

const app = initializeApp(firebaseConfig);

let auth: Auth;

if (!getAuth.length) {
    auth = getAuth(app);
} else {
    try {
        const { getReactPers } = require('firebase/auth');
        auth = initializeAuth(app, {
            persistence: getReactPers(AsyncStorage),
        });
    } catch (e) {
        auth = getAuth(app);
    }
}

export { auth };