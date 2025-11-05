import { db } from "./firebaseConfig.js";
import {
  collection,
  addDoc,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

const collectionRef = collection(db, "nilaiMahasiswa");

// Tambah data ke Firestore
export async function tambahDataMahasiswa(data) {
  await addDoc(collectionRef, data);
}

// Ambil semua data dari Firestore
export async function ambilSemuaData() {
  const querySnapshot = await getDocs(collectionRef);
  return querySnapshot.docs.map((doc, index) => ({
    no: index + 1,
    id: doc.id,
    ...doc.data(),
  }));
}
