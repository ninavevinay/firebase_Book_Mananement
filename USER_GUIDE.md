# 📚 Library Book Management App - User Guide

## 🌐 Access the Website

**Live URL:** https://app-book-b01ce.web.app

Simply visit this link in your browser. No installation required!

---

## ✨ Features

- **Add Books:** Add new books with title, author, and availability status.
- **View Books:** See all books in a table with their details.
- **Edit Books:** Update book information by clicking the "Edit" button.
- **Delete Books:** Remove books by clicking the "Delete" button.
- **Status Toggle:** Mark books as "Available" or "Not Available".

---

## 📖 How to Use

### 1. Add a New Book

1. Go to the top form section
2. Enter the **Book Title** (e.g., "The Great Gatsby")
3. Enter the **Book Author** (e.g., "F. Scott Fitzgerald")
4. Select the status:
   - Click **Available** (green) if the book is available
   - Click **Not Available** (red) if the book is borrowed/unavailable
5. Click **Add / Update** button
6. You should see a success message: "New Book added successfully!"
7. The book will appear in the table below

### 2. View All Books

- The table below the form shows all books in the library
- Columns: ID, Book Title, Book Author, Status, Action buttons
- Refresh the list anytime by clicking the **Refresh List** button

### 3. Edit a Book

1. Find the book in the table
2. Click the **Edit** button (secondary button)
3. The form will populate with the book's current data
4. Make changes as needed
5. Click **Add / Update** to save
6. You should see: "Updated successfully!"

### 4. Delete a Book

1. Find the book in the table
2. Click the **Delete** button (red)
3. The book will be removed immediately
4. The table will refresh automatically

---

## ⚠️ Troubleshooting

### I see "Missing or insufficient permissions" error

This means the Firestore database rules need to be adjusted. **Contact the app owner** and ask them to:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **app-book-b01ce**
3. Navigate to: **Build → Firestore Database → Rules**
4. Replace the rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /books/{bookId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

5. Click **Publish**
6. Then enable **Anonymous Authentication**:
   - Go to **Build → Authentication → Sign-in method**
   - Click **Anonymous**
   - Click **Enable**
   - Click **Save**

After these steps, refresh the app and try again.

### The page takes too long to load

- Check your internet connection
- Try refreshing the page (Ctrl+R or Cmd+R)
- Clear your browser cache if issues persist

### Data is not saving

- Check the browser's developer console (F12 or Cmd+Shift+I)
- Look for error messages in red text
- Take a screenshot and send it to the app owner
- Ensure you have internet connectivity

---

## 🔐 Security & Privacy

- All data is stored in Google Firebase (secure cloud database)
- The app uses optional user authentication (if enabled by the admin)
- Anyone with the link can access the app
- All users share the same book database (collaborative)

---

## 📞 Support

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Take a screenshot of the error
3. Note your browser and device type
4. Contact the app owner with details

---

## 🎨 Browser Compatibility

Works best on:

- ✅ Chrome / Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

**Version:** 1.0 | **Last Updated:** November 13, 2025
