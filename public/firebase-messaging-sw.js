/* public/firebase-messaging-sw.js */
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: "AIzaSyB49jcLGRSNYhFqVBJrVTfFRvgVGI1Ef-g",
    authDomain: "sih-2025-f752f.firebaseapp.com",
    projectId: "sih-2025-f752f",
    storageBucket: "sih-2025-f752f.firebasestorage.app",
    messagingSenderId: "417735549459",
    appId: "1:417735549459:web:b7929dad22fa27af20d5e6",
    measurementId: "G-N8Q9YW6H81"
});

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log("📩 Received background message: ", payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/favicon.ico",
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
