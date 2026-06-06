const firebaseConfig = {
  apiKey: "AIzaSyBKkYzc-Y4r0UUHugiVZ775ZJMFUrkXlfg",
  authDomain: "urban-threads-store-a7958.firebaseapp.com",
  projectId: "urban-threads-store-a7958",
  storageBucket: "urban-threads-store-a7958.firebasestorage.app",
  messagingSenderId: "186759265656",
  appId: "1:186759265656:web:f9c147c14944ae86cb1c8d"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();