import subprocess
import os
import json

# Project paths - dynamically resolve to actual project directory
CORE_DIR = os.path.dirname(os.path.abspath(__file__))  # .../backend/app/core
PROJECT_ROOT = os.path.abspath(os.path.join(CORE_DIR, "../../../"))  # .../BlockForge
ZKP_BUILD_DIR = os.path.join(PROJECT_ROOT, "zkp/build")
ZKP_RUNTIME_DIR = os.path.join(PROJECT_ROOT, "zkp/runtime")

# BN128 Field Prime
PRIME = 21888242871839275222246405745257275088548364400416034343698204186575808495617

def hex_to_field_element(hex_str: str) -> int:
    """Converts a 0x-prefixed hex string to a field element integer."""
    if hex_str.startswith("0x"):
        hex_str = hex_str[2:]
    return int(hex_str, 16) % PRIME

def generate_and_verify_proof(user_hash_hex: str, stored_hash_hex: str) -> bool:
    """
    Generates a fresh witness and proof for the given hashes, then verifies it.
    Returns True if the cryptographic verification succeeds.
    """
    try:
        # 1. Prepare Inputs
        user_val = hex_to_field_element(user_hash_hex)
        stored_val = hex_to_field_element(stored_hash_hex)
        
        input_data = {
            "documentHash": user_val,
            "storedHash": stored_val
        }
        
        input_path = os.path.join(ZKP_RUNTIME_DIR, "input.json")
        with open(input_path, "w") as f:
            json.dump(input_data, f)

        # 2. Generate Witness
        # node build/hash_integrity_js/generate_witness.js ...
        witness_path = os.path.join(ZKP_RUNTIME_DIR, "witness.wtns")
        wasm_path = os.path.join(ZKP_BUILD_DIR, "hash_integrity_js/hash_integrity.wasm")
        witness_gen_script = os.path.join(ZKP_BUILD_DIR, "hash_integrity_js/generate_witness.js")
        
        subprocess.run(
            ["node", witness_gen_script, wasm_path, input_path, witness_path],
            check=True,
            capture_output=True
        )

        # 3. Generate Proof
        # snarkjs groth16 prove ...
        zkey_path = os.path.join(ZKP_BUILD_DIR, "hash_integrity.zkey")
        proof_path = os.path.join(ZKP_RUNTIME_DIR, "proof.json")
        public_path = os.path.join(ZKP_RUNTIME_DIR, "public.json")
        
        subprocess.run(
            ["snarkjs", "groth16", "prove", zkey_path, witness_path, proof_path, public_path],
            check=True,
            capture_output=True
        )

        # 4. Verify Proof
        # snarkjs groth16 verify ...
        vkey_path = os.path.join(ZKP_BUILD_DIR, "verification_key.json")
        
        result = subprocess.run(
            ["snarkjs", "groth16", "verify", vkey_path, public_path, proof_path],
            capture_output=True,
            text=True
        )
        
        return "OK!" in result.stdout

    except Exception as e:
        print(f"ZKP Runtime Error: {e}")
        return False
