const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DocumentRegistry", function () {
    it("should register and update document status", async function () {
        const Registry = await ethers.getContractFactory("DocumentRegistry");
        const registry = await Registry.deploy();
        await registry.waitForDeployment();

        const trackingId = "RP-001";
        const hash = ethers.keccak256(ethers.toUtf8Bytes("sample"));

        await registry.registerDocument(trackingId, hash);
        await registry.updateStatus(trackingId, 1);

        const doc = await registry.getDocument(trackingId);
        expect(doc[0]).to.equal(hash);
        expect(doc[1]).to.equal(1);
    });
});
