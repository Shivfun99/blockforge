const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
    const Registry = await hre.ethers.getContractFactory("DocumentRegistry");
    const registry = await Registry.deploy();
    await registry.waitForDeployment();

    const address = await registry.getAddress();

    console.log("DocumentRegistry deployed to:", address);

    fs.writeFileSync(
        path.join(__dirname, "../deployed.json"),
        JSON.stringify({ address }, null, 2)
    );
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
