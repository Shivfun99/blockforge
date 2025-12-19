# BlockForge – Full Zero-Knowledge Proof Layer

This directory contains a REAL Groth16 zero-knowledge proof implementation using Circom and snarkjs.

## Features
- **Trusted Setup**: Full Powers of Tau ceremony (.ptau) and Groth16 setup (.zkey).
- **Circom Circuit**: `hash_integrity.circom` for cryptographic equality checks.
- **Witness & Proof**: Automated witness extraction and Groth16 proof generation.
- **Verification**: Cryptographic proof verification integrated into the FastAPI backend.

## 🛠️ Maintenance Commands

If you modify the circuit, run the following to rebuild:

1. **Compile Circuit**:
   ```bash
   circom circuits/hash_integrity.circom --r1cs --wasm --sym -o build
   ```

2. **Generate Proof** (Manual):
   - Update `zkp/input.json`.
   - Run:
   ```bash
   node build/hash_integrity_js/generate_witness.js build/hash_integrity_js/hash_integrity.wasm input.json build/witness.wtns
   snarkjs groth16 prove build/hash_integrity.zkey build/witness.wtns build/proof.json build/public.json
   ```

3. **Verify Proof**:
   ```bash
   snarkjs groth16 verify build/verification_key.json build/public.json build/proof.json
   ```

---
*Note: This is NOT a mock. All verification is cryptographically valid.*
