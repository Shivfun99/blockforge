from web3 import Web3
import json
import os

RPC_URL = os.getenv("BLOCKCHAIN_RPC", "http://127.0.0.1:8545")

# Paths to blockchain artifacts
# Correct path resolution regardless of from where this is called
CORE_DIR = os.path.dirname(os.path.abspath(__file__)) # .../backend/app/core
BASE_DIR = os.path.abspath(os.path.join(CORE_DIR, "../../../")) # .../BlockForge

DEPLOYED_PATH = os.path.join(BASE_DIR, "blockchain/deployed.json")
ARTIFACT_PATH = os.path.join(BASE_DIR, "blockchain/artifacts/contracts/DocumentRegistry.sol/DocumentRegistry.json")

print(f"DEBUG: Looking for deployed.json at {DEPLOYED_PATH}")

if not os.path.exists(DEPLOYED_PATH):
    raise RuntimeError(f"Contract not deployed. deployed.json missing at {DEPLOYED_PATH}")

if not os.path.exists(ARTIFACT_PATH):
    raise RuntimeError(f"Artifacts missing at {ARTIFACT_PATH}. Run 'npx hardhat compile' in blockchain directory.")

with open(DEPLOYED_PATH) as f:
    deployed = json.load(f)

with open(ARTIFACT_PATH) as f:
    artifact = json.load(f)
    ABI = artifact["abi"]

w3 = Web3(Web3.HTTPProvider(RPC_URL))
CONTRACT_ADDRESS = Web3.to_checksum_address(deployed["address"])

# Fail-early check
code = w3.eth.get_code(CONTRACT_ADDRESS)
if code == b'\x00' or code == b'':
    raise RuntimeError(f"No contract code found at {CONTRACT_ADDRESS}. Ensure Hardhat node is running and contract is deployed.")

contract = w3.eth.contract(address=CONTRACT_ADDRESS, abi=ABI)
