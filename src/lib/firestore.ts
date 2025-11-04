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

export async function getUserProgress(
  userId: string
): Promise<UserProgress | null> {
  const userDocRef = doc(db, 'userProgress', userId);
  const userDocSnap = await getDoc(userDocRef);

  if (userDocSnap.exists()) {
    return userDocSnap.data() as UserProgress;
  } else {
    const newUserProgress: UserProgress = {
      userId,
      ...defaultUserProgress,
    };
    await setDoc(userDocRef, newUserProgress);
    return newUserProgress;
  }
}

export async function updateUserProgress(
  userId: string,
  data: Partial<UserProgress>
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, data);
}

export async function updateUserProfile(
  userId: string,
  profileData: Partial<UserProfile>
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  const userDocSnap = await getDoc(userDocRef);

  if (!userDocSnap.exists()) {
    await getUserProgress(userId); 
  }

  const updateData: { [key: string]: any } = {};
  for (const [key, value] of Object.entries(profileData)) {
    updateData[`profile.${key}`] = value;
  }

  await updateDoc(userDocRef, updateData);
}

export async function addEmergencyContact(
  userId: string,
  contact: EmergencyContact
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, {
    emergencyContacts: arrayUnion(contact),
  });
}

export async function removeEmergencyContact(
  userId: string,
  contact: EmergencyContact
): Promise<void> {
  const userDocRef = doc(db, 'userProgress', userId);
  await updateDoc(userDocRef, {
    emergencyContacts: arrayRemove(contact),
  });
}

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
    const logDocRef = doc(logsCollectionRef, logId);
    try {
      await updateDoc(logDocRef, { chatHistory });
      return logId;
    } catch (error) {
      const permissionError = new FirestorePermissionError({
        path: logDocRef.path,
        operation: 'update',
        requestResourceData: { chatHistory },
      });
      errorEmitter.emit('permission-error', permissionError);
      throw permissionError;
    }
  } else {
    const newLogData: Omit<EmergencyChatLog, 'id'> = {
      userId,
      startedAt: serverTimestamp(),
      initialPrompt: initialPrompt || 'Chat iniciado sin descripción',
      chatHistory: chatHistory || [],
    };
    try {
      const docRef = await addDoc(logsCollectionRef, newLogData);
      return docRef.id;
    } catch (error) {
      const permissionError = new FirestorePermissionError({
        path: logsCollectionRef.path,
        operation: 'create',
        requestResourceData: newLogData,
      });
      errorEmitter.emit('permission-error', permissionError);
      throw permissionError;
    }
  }
}
