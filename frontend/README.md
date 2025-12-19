# BlockForge Frontend (Hackathon Version)

This is a demo-ready dashboard built to showcase the core value proposition of BlockForge: **Decentralized, Private Document Tracking.**

## 🚀 Key Features

- **Role-Based Experience**: 
  - **Citizen**: Register documents with conceptual IPFS storage and verify integrity via ZKP.
  - **Postal Officer**: Simulates the logistics lifecycle on the blockchain.
  - **Court / Admin**: High-level audit view of all system events.
- **ZKP Integration**: Direct connection to the backend ZKP verifier to prove hash integrity without content exposure.
- **Blockchain Sync**: Automatically targets the active Hardhat/FastAPI environment.

## 🛠️ How to Use

1. **Start the demo**:
   ```bash
   npm run dev
   ```
2. **Access the portal**: Open `http://localhost:3000` (or the port specified by Next.js).
3. **Citizen Flow**:
   - Select **Citizen**.
   - Go to **Register**.
   - Enter a tracking ID and some content.
   - Copy the `document_hash` from the result.
   - Go to **Verify Integrity** and paste the hash to see the ZKP result.
4. **Officer/Admin Flow**: Switch roles from the dashboard to explore the different perspectives.

## 📝 Demo Notes
- Authentication is mocked for speed; no real passwords required.
- Wallet connection uses `window.ethereum` (MetaMask) for read-only identity display.
- Document storage on IPFS is conceptualized in the UI but uses the standard backend API for hashing.
