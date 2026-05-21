// 1. Firebase ki Libraries mangwao seedha Google se (CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 2. Aapki Config (Screenshot wali)
const firebaseConfig = {
  apiKey: "AIzaSyAjkSCNKyJHe0Iwric7PW27w4LyfSkJc",
  authDomain: "form-28b73.firebaseapp.com",
  projectId: "form-28b73",
  storageBucket: "form-28b73.firebasestorage.app",
  messagingSenderId: "954773852716",
  appId: "1:954773852716:web:d8a39c73850f3d2583a089"
};

// 3. Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


function submitForm() {
  
let name = document.getElementById("name").value ;
let fathersName = document.getElementById("fathersName").value ;
let dateOfBirth = document.getElementById("dateOfBirth").value ;
let address = document.getElementById("address").value ;
let phone = document.getElementById("phone").value ;
let email = document.getElementById("email").value ;
let qualification = document.getElementById("qualification").value ;
let occupation = document.getElementById("occupation").value ;
let income = document.getElementById("income").value ;



  return {
    name: name,
    fathersName: fathersName,
    dateOfBirth: dateOfBirth,
    address: address,
    phone: phone,
    email: email,
    qualification: qualification,
    occupation: occupation,
    income: income
  };
}
document.getElementById("submit").addEventListener("click", async (e) => {
    e.preventDefault(); // Browser ko reload hone se rok diya
    
    // Yahan humne function ko call kiya
    const formData = submitForm();
    
    console.log("Database mein ye ja raha hai:", formData);

    try {
        // 'db' aapka initialize kiya hua variable hai
        // 'formResponses' collection ka naam hai (kuch bhi rakh sakte ho)
        const docRef = await addDoc(collection(db, "formResponses"), formData);
        
        alert("Mubarak ho Abdullah! Data save ho gaya ID: " + docRef.id);
        
    } catch (error) {
        console.error("Bhai error aa gaya: ", error);
        alert("Data save nahi hua, Firestore check karo!");
    }
});

// e.preventDefault();