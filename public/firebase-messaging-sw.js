importScripts(
  "https://www.gstatic.com/firebasejs/9.21.0/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.21.0/firebase-messaging-compat.js",
);

const firebaseConfig = {
  apiKey: "AIzaSyBPRD41KRvwVviguEKXxSdjy36uY7jJmOg",
  authDomain: "vsb-auction-house.firebaseapp.com",
  projectId: "vsb-auction-house",
  storageBucket: "vsb-auction-house.firebasestorage.app",
  messagingSenderId: "584022070686",
  appId: "1:584022070686:web:6a530ad59797351094328f",
  measurementId: "G-Y80QEG25RT",
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    "[firebase-messaging-sw.js] Received background message ",
    payload,
  );
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/firebase-logo.png",
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
