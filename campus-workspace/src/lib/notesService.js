import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { db } from './firebase.js'

const COLLECTION = 'notes'

export function subscribeToNotes(uid, onData, onError) {
  const q = query(collection(db, COLLECTION), where('userId', '==', uid), orderBy('createdAt', 'desc'))
  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  )
}

export function createNote(uid, title, content) {
  return addDoc(collection(db, COLLECTION), {
    title: title.trim(),
    content: content.trim(),
    userId: uid,
    createdAt: serverTimestamp(),
  })
}

export function updateNote(id, title, content) {
  return updateDoc(doc(db, COLLECTION, id), {
    title: title.trim(),
    content: content.trim(),
  })
}

export function deleteNote(id) {
  return deleteDoc(doc(db, COLLECTION, id))
}
