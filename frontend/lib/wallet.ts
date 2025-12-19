export async function connectWallet() {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
        try {
            const accounts = await (window as any).ethereum.request({ method: "eth_requestAccounts" });
            return accounts[0];
        } catch (error) {
            console.error("User denied account access");
            return null;
        }
    }
    console.log("No ethereum provider found");
    return null;
}
