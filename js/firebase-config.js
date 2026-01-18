const firebaseConfig = {
    apiKey: "MASUKKAN_API_KEY_ANDA",
    authDomain: "MASUKKAN_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://MASUKKAN_PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "MASUKKAN_PROJECT_ID",
    storageBucket: "MASUKKAN_PROJECT_ID.appspot.com",
    messagingSenderId: "ID_ANDA",
    appId: "APP_ID_ANDA"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.database();

// Definisi Admin secara Global
const urlParams = new URLSearchParams(window.location.search);
const isAdmin = urlParams.get('role') === 'panitiaM7';