import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyAaJdCvxqstldmi73y7jkyEKFRTvmpKYhs',
  authDomain: 'hwfacts-363e9.firebaseapp.com',
  projectId: 'hwfacts-363e9',
  storageBucket: 'hwfacts-363e9.firebasestorage.app',
  messagingSenderId: '649599287428',
  appId: '1:649599287428:web:23470e0eb27b5b5c8d02d1',
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export { app, db }
