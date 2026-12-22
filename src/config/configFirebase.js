import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBPRD41KRvwVviguEKXxSdjy36uY7jJmOg",
  authDomain: "vsb-auction-house.firebaseapp.com",
  projectId: "vsb-auction-house",
  storageBucket: "vsb-auction-house.firebasestorage.app",
  messagingSenderId: "584022070686",
  appId: "1:584022070686:web:6a530ad59797351094328f",
  measurementId: "G-Y80QEG25RT",
};

const app = initializeApp(firebaseConfig);

export const messaging = getMessaging(app);

const vapidKey = import.meta.env.VITE_APP_FCM_TOKEN;

export const requestNotificationPermission = async () => {
  try {
    if (!("Notification" in window)) {
      console.log("Notifications not supported");
      return null;
    }

    const permission = await Notification.requestPermission();

    console.log("Notification permission:", permission);

    if (permission !== "granted") {
      return null;
    }

    // Register Firebase service worker
    const registration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js",
    );

    console.log("Firebase SW registered:", registration);

    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: registration,
    });

    console.log("FCM Token:", token);

    return token || null;
  } catch (error) {
    console.error("FCM Error:", error);
    return null;
  }
};

export const listenForMessages = (callback) => {
  return onMessage(messaging, callback);
};
