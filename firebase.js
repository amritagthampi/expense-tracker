// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvrhiMUjz-g6Ub4vochuZnqXbY0wCDcr0",
  authDomain: "expense-tracker-d7d35.firebaseapp.com",
  projectId: "expense-tracker-d7d35",
  storageBucket: "expense-tracker-d7d35.appspot.com",
  messagingSenderId: "55745702343",
  appId: "1:55745702343:web:3b532ba8619030bc21d1e2"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
const auth = firebase.auth();        // Authentication
const db = firebase.firestore();     // Firestore database
const storage = firebase.storage();   // Storage for receipts

