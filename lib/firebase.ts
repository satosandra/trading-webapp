import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const googleAuthConfig = {
  apiKey: "AIzaSyD8BOVBBzSuRE6XBG_9_oAOwG84oAp5Qnc",
  authDomain: "ksbdatatech-a01c9.firebaseapp.com",
  databaseURL: "https://ksbdatatech-a01c9-default-rtdb.firebaseio.com",
  projectId: "ksbdatatech-a01c9",
  storageBucket: "ksbdatatech-a01c9.appspot.com",
  messagingSenderId: "1060149520292",
  appId: "1:1060149520292:web:8ab1420f025497debec331",
  measurementId: "G-W12WVFM0N2"
};

const fcmConfig = {
  apiKey: "AIzaSyD8BOVBBzSuRE6XBG_9_oAOwG84oAp5Qnc",
  authDomain: "ksbdatatech-a01c9.firebaseapp.com",
  databaseURL: "https://ksbdatatech-a01c9-default-rtdb.firebaseio.com",
  projectId: "ksbdatatech-a01c9",
  storageBucket: "ksbdatatech-a01c9.appspot.com",
  messagingSenderId: "1060149520292",
  appId: "1:1060149520292:web:9d0858eb59527b00bec331",
  measurementId: "G-7MTQ1QSPE6",
}

const authApp =  
   getApps().find((a) => a.name === "authApp") || 
     initializeApp(googleAuthConfig, "authApp");


const fcmApp = 
   getApps().find((a) => a.name === "fcmApp") || 
     initializeApp(fcmConfig, "fcmApp");
     
  export const auth = getAuth(authApp);
  export const googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: "select_account" });

  export const getFirebaseMessaging = () => {
    if (typeof window !== "undefined") {
      return getMessaging(fcmApp)
    }
    return null;
  };

  export const getFCMToken = async (): Promise<string | null> => {
    try {
     const messaging = getFirebaseMessaging();
     if (!messaging) return null;

     const permission = await Notification.requestPermission();
     if (permission !== "granted") return null;

     const token = await getToken(messaging, {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
     });

     console.log("✅ FCM Token:", token);

     return token || null;
    } catch (err) {
     console.error("FCM token error:", err);
     return null;
    }
  };

  export const onForegroundMessage = () => {
    const messaging = getFirebaseMessaging();
    if (!messaging) return;

    onMessage(messaging, (payload) => {

      new Notification(payload.notification?.title || "Notification", {
        body: payload.notification?.body,
        icon: "/logo.png",
      });
    });
  };


googleProvider.setCustomParameters({
    prompt: 'select_account'
});

