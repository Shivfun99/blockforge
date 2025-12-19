// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DocumentRegistry {

    enum Status {
        CREATED,
        ACCEPTED,
        IN_TRANSIT,
        DELIVERED
    }

    struct Document {
        bytes32 documentHash;
        Status status;
        uint256 timestamp;
    }

    mapping(string => Document) private documents;
    string[] private allTrackingIds;

    event DocumentRegistered(string trackingId, bytes32 documentHash);
    event StatusUpdated(string trackingId, Status previousStatus, Status newStatus, uint256 timestamp);

    function registerDocument(
        string memory trackingId,
        bytes32 documentHash
    ) public {
        require(documents[trackingId].timestamp == 0, "Already registered");

        documents[trackingId] = Document({
            documentHash: documentHash,
            status: Status.CREATED,
            timestamp: block.timestamp
        });

        allTrackingIds.push(trackingId);
        emit DocumentRegistered(trackingId, documentHash);
    }
    
    function getAllTrackingIds() public view returns (string[] memory) {
        return allTrackingIds;
    }

    function updateStatus(
        string memory trackingId,
        Status newStatus
    ) public {
        require(documents[trackingId].timestamp != 0, "Not registered");
        Status currentStatus = documents[trackingId].status;
        
        // Rules: No skipping states (must be exactly +1 in enum)
        // No reverting states (already covered by > check)
        // No updates if terminal (already covered by uint8 check)
        require(uint8(newStatus) == uint8(currentStatus) + 1, "Invalid status flow: Status must follow exact sequence");

        documents[trackingId].status = newStatus;
        emit StatusUpdated(trackingId, currentStatus, newStatus, block.timestamp);
    }

    function getDocument(
        string memory trackingId
    ) public view returns (bytes32, Status, uint256) {
        Document memory doc = documents[trackingId];
        require(doc.timestamp != 0, "Not found");
        return (doc.documentHash, doc.status, doc.timestamp);
    }
}
