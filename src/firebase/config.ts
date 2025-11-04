
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';

export const firebaseConfig = {
  "projectId": "asist-ai-project",
  "appId": "1:637731792643:web:e43b6b1580f1a5b6d1396f",
  "storageBucket": "asist-ai-project.appspot.com",
  "apiKey": "AIzaSyB8WJ5L_7zX3sX-A9eYk8F_Z7g3c_t0iQc",
  "authDomain": "asist-ai-project.firebaseapp.com",
  "messagingSenderId": "637731792643"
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
