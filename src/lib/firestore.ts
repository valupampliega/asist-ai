import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';
import {db} from '@/firebase/config';
import type {
  UserProfile,
  EmergencyContact,
  QuizScores,
  EmergencyLog,
  UserProgress,
} from './types';

const defaultUserProgress: Omit<UserProgress, 'userId'> = {
  profile: {
    fullName: '',
    dni: '',
    dateOfBirth: '',
    address: '',
    mobilePhone: '',
    landlinePhone: '',
    healthInsurance: '',
    insuranceMemberId: '',
    bloodType: '',
    preExistingCondition: '',
  },
  emergencyContacts: [],
  quizScores: {},
  completedScenarioTopics: [],
  completedGames: [],
  tutorialCompleted: false,
};

/**
 * Retrieves a user's progress document, creating it if it doesn't exist.
 * @param userId The user's unique ID.
 * @returns A promise that resolves to the user's progress data.
 */
export async function getUserProgress(
  userId: string
): Promise<UserProgress | null> {
  const userDocRef = doc(db, 'userProgress', userId);
  const userDocSnap = await getDoc(userDocRef);

  if (userDocSnap.exists()) {
    return userDocSnap.data() as UserProgress;
  } else {
    // Document doesn't exist, so create it with a default structure
    const newUserProgress: UserProgress = {
      userId,
      ...defaultUserProgress,
    };
    await setDoc(userDocRef, newUserProgress);
    return newUserProgress;
  }
}

/**
 * Updates the user's profile data.
 * @param userId The user's unique ID.
 * @param profileData The partial profile data to update.
 */
export async function updateUserProfile(
  userId: string,
  profileData: Partial<UserProfile>
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, {
    profile: profileData,
  });
}

/**
 * Adds a new emergency contact for the user.
 * @param userId The user's unique ID.
 * @param contact The emergency contact to add.
 */
export async function addEmergencyContact(
  userId: string,
  contact: EmergencyContact
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, {
    emergencyContacts: arrayUnion(contact),
  });
}

/**
 * Removes an emergency contact for the user.
 * @param userId The user's unique ID.
 * @param contact The emergency contact to remove.
 */
export async function removeEmergencyContact(
  userId: string,
  contact: EmergencyContact
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, {
    emergencyContacts: arrayRemove(contact),
  });
}

/**
 * Updates the user's score for a specific quiz.
 * @param userId The user's unique ID.
 * @param topic The quiz topic (e.g., "CPR").
 * @param score The new score object.
 */
export async function updateUserQuizScore(
  userId: string,
  topic: string,
  score: {score: number; total: number}
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, {
    [`quizScores.${topic}`]: score,
  });
}

/**
 * Logs an emergency event to the database.
 * @param logData The data for the emergency log.
 */
export async function logEmergencyEventInDb(
  logData: Omit<EmergencyLog, 'timestamp' | 'id'>
): Promise<void> {
  const logCollectionRef = collection(db, 'emergencyLogs');
  await addDoc(logCollectionRef, {
    ...logData,
    timestamp: serverTimestamp(),
  });
}
