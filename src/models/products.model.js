import { db } from '../data/data.js';
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';

const productsCollection = collection(db, 'products');

export async function getAllProducts() {
  const querySnapshot = await getDocs(productsCollection);
  const products = [];
  querySnapshot.forEach((docSnapshot) => {
    products.push({ id: docSnapshot.id, ...docSnapshot.data() });
  });
  return products;
}


export async function getProductById(id) {
  const docRef = doc(productsCollection, id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
}


export async function saveProduct(productData) {
  const docRef = await addDoc(productsCollection, productData);
  return { id: docRef.id, ...productData };
}

export async function deleteProduct(id) {
  const docRef = doc(productsCollection, id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) {
    return null;
  }
  await deleteDoc(docRef);
  return { id, message: 'Producto eliminado con éxito' };
}
