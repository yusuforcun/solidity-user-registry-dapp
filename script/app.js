const CONTRACT_ADDRESS = "0x1C080ECAF6948e4D67A5C66B0EfE3097Ed9255Ce";

const CONTRACT_ABI = [
    "function registerUser(string memory _name, uint256 _age) public",
    "function getUser(address _userAddress) public view returns (string memory name, uint256 age, bool isRegistered)"
];

let provider;
let signer;
let contract;

const connectBtn = document.getElementById('connectBtn');
const walletStatus = document.getElementById('walletStatus');
const registryForm = document.getElementById('registryForm');
const userNameInput = document.getElementById('userName');
const userAgeInput = document.getElementById('userAge');
const registerBtn = document.getElementById('registerBtn');
const profileCard = document.getElementById('profileCard');
const displayName = document.getElementById('displayName');
const displayAge = document.getElementById('displayAge');
const displayStatus = document.getElementById('displayStatus');

async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
        try {
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            
            provider = new ethers.BrowserProvider(window.ethereum);
            signer = await provider.getSigner();
            
            const address = await signer.getAddress();
            walletStatus.innerText = `Connected: ${address.substring(0,6)}...${address.substring(38)}`;
            connectBtn.style.display = 'none';
            registryForm.style.display = 'block';

            contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

            await loadUserProfile(address);

        } catch (error) {
            console.error("Connection error:", error);
            alert("Wallet connection rejected.");
        }
    } else {
        alert("Please install MetaMask!");
    }
}

async function loadUserProfile(address) {
    try {
        const userData = await contract.getUser(address);
        
        if (userData.isRegistered) {
            profileCard.style.display = 'block';
            displayName.innerText = userData.name;
            displayAge.innerText = userData.age.toString();
            displayStatus.innerText = "Registered Successfully ✅";
        } else {
            profileCard.style.display = 'block';
            displayName.innerText = "No profile found";
            displayAge.innerText = "N/A";
            displayStatus.innerText = "Not Registered Yet ❌";
        }
    } catch (error) {
        console.error("Error loading profile:", error);
    }
}

async function registerUser() {
    const name = userNameInput.value.trim();
    const age = userAgeInput.value.trim();

    if (!name || !age) {
        alert("Please fill in all fields!");
        return;
    }

    try {
        registerBtn.disabled = true;
        registerBtn.innerText = "Waiting for Confirmation...";

        const tx = await contract.registerUser(name, parseInt(age));
        
        registerBtn.innerText = "Processing on Blockchain...";
        await tx.wait();

        alert("Profile registered successfully!");
        
        const address = await signer.getAddress();
        await loadUserProfile(address);

        userNameInput.value = "";
        userAgeInput.value = "";

    } catch (error) {
        console.error("Registration error:", error);
        alert("Transaction failed.");
    } finally {
        registerBtn.disabled = false;
        registerBtn.innerText = "Register on Blockchain";
    }
}

connectBtn.addEventListener('click', connectWallet);
registerBtn.addEventListener('click', registerUser);