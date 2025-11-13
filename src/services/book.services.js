import { db } from "../firebase-config";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";

const bookCollectionRef = collection(db, "books");

class BookDataService {
  // Add a new book (used as addBooks in components)
  addBooks = (newBook) => {
    return addDoc(bookCollectionRef, newBook);
  };

  // Update existing book
  updateBook = (id, updatedBook) => {
    const bookDoc = doc(db, "books", id);
    return updateDoc(bookDoc, updatedBook);
  };

  // Delete a book (used as deleteBook in components)
  deleteBook = (id) => {
    const bookDoc = doc(db, "books", id);
    return deleteDoc(bookDoc);
  };

  // Get all books
  getAllBooks = () => {
    return getDocs(bookCollectionRef);
  };

  // Get single book by id
  getBook = (id) => {
    const bookDoc = doc(db, "books", id);
    return getDoc(bookDoc);
  };

  // Subscribe to real-time updates for all books
  // Returns an unsubscribe function
  subscribeToBooks = (onSuccess, onError) => {
    return onSnapshot(
      bookCollectionRef,
      (snapshot) => {
        // This callback fires immediately and whenever data changes
        const docs = [];
        snapshot.forEach((doc) => {
          docs.push(doc);
        });
        onSuccess(docs);
      },
      (error) => {
        console.error("Real-time listener error:", error);
        onError(error);
      }
    );
  };
}

export default new BookDataService();