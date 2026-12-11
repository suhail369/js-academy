/* =====================================================================
   Firebase project settings for optional cloud sync (js/core/cloud.js).

   This object is NOT a secret: every Firebase web app ships it to the
   browser. The data is protected by Firebase Authentication plus the
   Firestore security rules in firestore.rules (only the signed-in family
   account can read or write its own folder).

   To use a different Firebase project, replace the values below with the
   config from Firebase console → Project settings → Your apps → Web app.
   Set it to null to hide cloud sync completely.
   ===================================================================== */
window.JSA = window.JSA || {};
window.JSA.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDALcqCMjohc15k2nOFghGKQmXcZbYQAds',
  authDomain: 'javascript-9b878.firebaseapp.com',
  projectId: 'javascript-9b878',
  storageBucket: 'javascript-9b878.firebasestorage.app',
  messagingSenderId: '82782955258',
  appId: '1:82782955258:web:cdfcc184a5201c871f0b43'
};
