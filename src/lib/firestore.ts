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
  getDocs,
  query,
  where,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db } from '@/firebase/config';
import type {
  UserProfile,
  EmergencyContact,
  QuizScores,
  EmergencyLog,
  UserProgress,
  Message,
  EmergencyChatLog,
} from './types';
import { FirestorePermissionError } from '@/firebase/errors';
import { errorEmitter } from '@/firebase/error-emitter';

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
 * Updates a user's progress document with partial data.
 * @param userId The user's unique ID.
 * @param data The partial user progress data to update.
 */
export async function updateUserProgress(
  userId: string,
  data: Partial<UserProgress>
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, data);
}

/**
 * Updates the user's profile data within the userProgress document.
 * @param userId The user's unique ID.
 * @param profileData The partial profile data to update.
 */
export async function updateUserProfile(
  userId: string,
  profileData: Partial<UserProfile>
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  const userDocSnap = await getDoc(userDocRef);

  if (!userDocSnap.exists()) {
    await getUserProgress(userId); // Ensure document exists
  }

  // To update nested object fields, we need to use dot notation
  const updateData: { [key: string]: any } = {};
  for (const [key, value] of Object.entries(profileData)) {
    updateData[`profile.${key}`] = value;
  }

  await updateDoc(userDocRef, updateData);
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
  score: { score: number; total: number }
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, {
    [`quizScores.${topic}`]: score,
  });
}

interface LogEmergencyChatParams {
  userId: string;
  logId?: string;
  initialPrompt?: string;
  chatHistory?: Message[];
}

export async function logEmergencyChat({
  userId,
  logId,
  initialPrompt,
  chatHistory,
}: LogEmergencyChatParams): Promise<string> {
  const logsCollectionRef = collection(
    db,
    'userProgress',
    userId,
    'emergencyChatLogs'
  );

  if (logId) {
    // Update existing log
    const logDocRef = doc(logsCollectionRef, logId);
    return updateDoc(logDocRef, { chatHistory })
      .then(() => logId)
      .catch(error => {
        const permissionError = new FirestorePermissionError({
          path: logDocRef.path,
          operation: 'update',
          requestResourceData: { chatHistory },
        });
        errorEmitter.emit('permission-error', permissionError);
        // Re-throw or handle as needed, here we re-throw to let the caller know
        throw permissionError;
      });
  } else {
    // Create new log
    const newLogData: Omit<EmergencyChatLog, 'id'> = {
      userId,
      startedAt: serverTimestamp(),
      initialPrompt: initialPrompt || 'Chat iniciado sin descripción',
      chatHistory: chatHistory || [],
    };
    return addDoc(logsCollectionRef, newLogData)
      .then(docRef => docRef.id)
      .catch(error => {
        const permissionError = new FirestorePermissionError({
          path: logsCollectionRef.path,
          operation: 'create',
          requestResourceData: newLogData,
        });
        errorEmitter.emit('permission-error', permissionError);
        // Re-throw to let the caller know
        throw permissionError;
      });
  }
}
