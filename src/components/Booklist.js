import React, { useEffect, useState } from "react";
import { Table, Alert, Badge, Dropdown } from "react-bootstrap";
import BookDataService from "../services/book.services";

const BooksList = ({ getBookId }) => {
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState({ error: false, msg: "" });

  useEffect(() => {
    // Set up real-time listener for instant updates across all users
    const unsubscribe = BookDataService.subscribeToBooks(
      (docs) => {
        // This callback fires instantly when data changes
        setBooks(docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        setMessage({ error: false, msg: "" });
      },
      (err) => {
        // Handle errors in real-time listener
        console.error("Error setting up real-time listener:", err);
        if (err?.code === "permission-denied") {
          setMessage({
            error: true,
            msg:
              "Missing or insufficient permissions. Check your Firestore rules or enable an auth provider (e.g. Anonymous) in Firebase Console.",
          });
        } else {
          setMessage({ error: true, msg: err.message });
        }
      }
    );

    // Cleanup: unsubscribe from listener when component unmounts
    return () => unsubscribe();
  }, []);

  const deleteHandler = async (id) => {
    try {
      await BookDataService.deleteBook(id);
    } catch (err) {
      console.error("Error deleting book:", err);
      if (err?.code === "permission-denied") {
        setMessage({
          error: true,
          msg:
            "Missing or insufficient permissions. Check your Firestore rules or enable an auth provider (e.g. Anonymous) in Firebase Console.",
        });
      } else {
        setMessage({ error: true, msg: err.message });
      }
    }
  };
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0">Books</h5>
      </div>

      {message?.msg && (
        <Alert
          variant={message?.error ? "danger" : "success"}
          dismissible
          onClose={() => setMessage({ error: false, msg: "" })}
        >
        {message?.msg}
        </Alert>
      )}

      {/* <pre>{JSON.stringify(books, undefined, 2)}</pre>} */}
      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>Book Title</th>
            <th>Book Author</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((doc, index) => {
            return (
              <tr key={doc.id}>
                <td>{index + 1}</td>
                <td>{doc.title}</td>
                <td>{doc.author}</td>
                <td>
                  {doc.status === "Available" ? (
                    <Badge bg="success">Available</Badge>
                  ) : (
                    <Badge bg="danger">Not Available</Badge>
                  )}
                </td>
                <td>
                  <Dropdown>
                    <Dropdown.Toggle variant="info" size="sm" id={`dropdown-${doc.id}`}>
                      Actions
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item
                        onClick={(e) => {
                          getBookId(doc.id);
                        }}
                      >
                        Edit
                      </Dropdown.Item>
                      <Dropdown.Divider />
                      <Dropdown.Item
                        onClick={(e) => deleteHandler(doc.id)}
                      >
                        Delete
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </>
  );
};

export default BooksList;