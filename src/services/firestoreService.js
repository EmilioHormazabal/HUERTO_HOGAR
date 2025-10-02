import { addDoc, collection } from "firebase/firestore";
import { db } from "../config/firebase";

export async function addUser(){
    return await addDoc(collection(db, "usuario"), {...user, createAt: new Date()});
};
