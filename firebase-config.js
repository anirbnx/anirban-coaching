import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const cfg={apiKey:"AIzaSyC6gdufb7fGSkc13WkakkWzV1tgeDsY6_E",authDomain:"anirban-coaching.firebaseapp.com",projectId:"anirban-coaching",appId:"1:10528331948:web:32e58dbbd0144c7a0ea709"};
const app=initializeApp(cfg);
export const auth=getAuth(app);
export const db=getFirestore(app);
