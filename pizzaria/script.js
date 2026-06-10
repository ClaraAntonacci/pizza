import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signInWithPopup, 
    GoogleAuthProvider, 
    onAuthStateChanged, 
    signOut 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    query, 
    orderBy, 
    onSnapshot 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = { 
  apiKey : "AIzaSyAnq7QmLzZFisLV9PfT59o-h_hECoIHGAA" , 
  authDomain : "pizzaria-25fc7.firebaseapp.com" , 
  projectId : "pizzaria-25fc7" , 
  storageBucket : "pizzaria-25fc7.firebasestorage.app" , 
  messagingSenderId : " 739223993089" ,
  appId : "1:739223993089:web:52b437a4b5f8b2d3b17900" 
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

//Elementos Visuais

const authScreen = document.getElementById('auth-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const pizzaGrid = document.getElementById('pizza-grid');

//Elementos Login

const inputEmail = document.getElementById('auth-email');
const inputSenha = document.getElementById('auth-senha');

//Elementos Cadastro

const inputNome = document.getElementById('pizza-nome');
const inputIngredientes = document.getElementById('pizza-ingredientes');
const inputTipo = document.getElementById('pizza-tipo');
const inputPreco = document.getElementById('pizza-preco');
const inputImagem = document.getElementById('pizza-imagem');

//Monitor de autenticação

onAuthStateChanged(auth, (user) =>{
    if(user){
        authScreen.classList.add('hidden');
        dashboardScreen.classList.remove('hidden');
        document.getElementById('user-display-name').textContent = user.displayName || user.email;
        carregarCardapio();
    }else{
        authScreen.classList.remove('hidden');
        dashboardScreen.classList.add('hidden');
        pizzaGrid.innerHTML = '';
    }
});
//Processos de Login/Cadastro

document.getElementById('btn-cadastro').addEventListener('click', async()=>{
    const email = inputEmail.ariaValueMax.trim();
    const senha = inputSenha.value.trim();
    if(!email || !senha) return alert('Preencha todos os campos');
    try{
        await createUserWithEmailAndPassword(auth, email, senha);
        alert('Conta criada com sucesso!');
    }catch(e){
        alert(e.message);
    }
});

document.getElementById('btn-login').addEventListener('click', async()=>{
    const email = inputEmail.ariaValueMax.trim();
    const senha = inputSenha.value.trim();
    if(!email || !senha) return alert('Preencha todos os campos');
    try{
        await signInWithEmailAndPassword(auth, email, senha);
    }catch(e){
        alert(e.message);
    }
});

document.getElementById('btn-google').addEventListener('click', async()=>{
    try{
        await signInWithPopup(auth, googleProvider);
    }catch(e){
        alert('Erro Google:' + e.message);
    }
});
document.getElementById('btn-logout').addEventListener('click', ()=> signOut(auth));

//Criação do cardápio

document.getElementById('btn-cadastrar').addEventListener('click', async()=>{
    const nome = inputNome.value.trim();
    const ingredientes = inputIngredientes.value.trim();
    const tipo = inputTipo.value;
    const preco = inputPreco.value.trim();
    const imagem = inputImagem.value.trim();

    if(!nome || !ingredientes || !preco) return alert('Preencha os campos obrigatórios');

    try{
        await addDoc(collection(db, 'pizzas'), {
            nome,
            ingredientes,
            tipo,
            preco: Number(preco),
            imagem
        });
        inputNome.value = '';
        inputIngredientes.value = '';
        inputPreco.value = '';
        inputImagem.value = '';
    }catch(e){
        console.error(e)
    }
});

