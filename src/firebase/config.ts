import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';

export const firebaseConfig = {
  "projectId": "studio-312260846-b0134",
  "appId": "1:1067664809119:web:6f6a61de4b015fdd0e16aa",
  "apiKey": "AIzaSyCoizPjqeYoCQexolhDwU_U66k9yTQr1jY",
  "authDomain": "studio-312260846-b0134.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "1067664809119"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

try {
    enableIndexedDbPersistence(db);
} catch (error) {
    if (error instanceof Error && error.name === 'failed-precondition') {
        console.warn('Multiple tabs open, persistence can only be enabled in one tab at a time.');
    } else if (error instanceof Error && error.name === 'unimplemented') {
        console.warn('The current browser does not support all of the features required to enable persistence.');
    }
}

export { auth, db };
