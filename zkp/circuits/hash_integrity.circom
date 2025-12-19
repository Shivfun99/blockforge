pragma circom 2.1.6;

template HashIntegrity() {
    signal input documentHash;
    signal input storedHash;

    // Constraint: documentHash must equal storedHash
    documentHash === storedHash;
}

component main = HashIntegrity();
