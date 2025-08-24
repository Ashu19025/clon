// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { onSnapshot, query, orderBy, collection } from "firebase/firestore";
import { db } from "./firebase";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB7gCGBK4ChZv_Xpzxzi6Xamo2okAesz1U",
  authDomain: "mini-twitter-4c077.firebaseapp.com",
  projectId: "mini-twitter-4c077",
  storageBucket: "mini-twitter-4c077.firebasestorage.app",
  messagingSenderId: "776489469708",
  appId: "1:776489469708:web:88e3f4b1a2deaea5c7eb29",
  measurementId: "G-L3LXL3435W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Firestore helpers
export const postsCollection = collection(db, "posts");
export const fetchPosts = async () => {
  const q = query(postsCollection, orderBy("timestamp", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const addPost = async (post) => {
  await addDoc(postsCollection, post);
};

export const subscribePosts = (callback) => {
  const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));
  return onSnapshot(q, (snapshot) => {
    const posts = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(posts);
  });
};

//Like a post 
