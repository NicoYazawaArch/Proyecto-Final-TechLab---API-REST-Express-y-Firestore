import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../config/firebase.js';

const PRODUCTS_COLLECTION = 'products';

export const getAllProductsModel = async () => {
  const querySnapshot = await getDocs(collection(db, PRODUCTS_COLLECTION));
  const products = [];
  querySnapshot.forEach((docSnap) => {
    products.push({ id: docSnap.id, ...docSnap.data() });
  });
  return products;
};

export const getProductByIdModel = async (id) => {
  const docRef = doc(db, PRODUCTS_COLLECTION, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return { id: docSnap.id, ...docSnap.data() };
};

export const createProductModel = async (productData) => {
  const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), productData);
  return { id: docRef.id, ...productData };
};

export const deleteProductModel = async (id) => {
  const docRef = doc(db, PRODUCTS_COLLECTION, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return false;
  }

  await deleteDoc(docRef);
  return true;
};
