import React, { useState } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import { auth, firebaseConfig } from "../firebase-config";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

const Auth = ({ show, mode, onHide }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ error: false, msg: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ error: false, msg: "" });
    setLoading(true);
    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage({ error: false, msg: "Signed in successfully" });
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        setMessage({ error: false, msg: "Account created and signed in" });
      }
      setTimeout(() => {
        onHide();
        setLoading(false);
      }, 800);
    } catch (err) {
      setLoading(false);
      // Helpful guidance when a sign-in provider is not enabled
      if (err?.code === "auth/configuration-not-found" || err?.code === "auth/operation-not-allowed") {
        const consoleLink = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/providers`;
        setMessage({
          error: true,
          msg: (
            <div>
              <div>
                Authentication provider not configured for this project ({err.code}).
              </div>
              <div className="mt-2">To enable it, open your Firebase Console and enable the Email/Password provider (or another provider you want):</div>
              <div className="mt-2">
                <a href={consoleLink} target="_blank" rel="noreferrer">
                  Open Authentication providers in Firebase Console
                </a>
              </div>
            </div>
          ),
        });
      } else {
        setMessage({ error: true, msg: err.message });
      }
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{mode === "login" ? "Sign In" : "Register"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {message.msg && (
          <Alert variant={message.error ? "danger" : "success"}>{message.msg}</Alert>
        )}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="authEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3" controlId="authPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </Form.Group>
          <div className="d-grid">
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default Auth;
