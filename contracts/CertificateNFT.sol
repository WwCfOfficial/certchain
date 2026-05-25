// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CertificateNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    struct Certificate {
        string recipientName;
        string courseName;
        string issuerName;
        string issueDate;
        string certificateType; // university, event, workshop, competition
        bytes32 contentHash;
        bool revoked;
    }

    mapping(uint256 => Certificate) public certificates;
    mapping(bytes32 => bool) public usedHashes;
    mapping(address => bool) public authorizedIssuers;

    event CertificateMinted(
        uint256 indexed tokenId,
        address indexed recipient,
        string recipientName,
        string courseName,
        string issuerName,
        string certificateType,
        bytes32 contentHash
    );

    event CertificateRevoked(uint256 indexed tokenId);
    event IssuerAuthorized(address indexed issuer);
    event IssuerRevoked(address indexed issuer);

    modifier onlyAuthorized() {
        require(
            authorizedIssuers[msg.sender] || msg.sender == owner(),
            "Not authorized to issue certificates"
        );
        _;
    }

    constructor() ERC721("CertChain Certificate", "CERT") Ownable(msg.sender) {
        authorizedIssuers[msg.sender] = true;
    }

    function authorizeIssuer(address issuer) external onlyOwner {
        authorizedIssuers[issuer] = true;
        emit IssuerAuthorized(issuer);
    }

    function revokeIssuer(address issuer) external onlyOwner {
        authorizedIssuers[issuer] = false;
        emit IssuerRevoked(issuer);
    }

    function mintCertificate(
        address recipient,
        string memory recipientName,
        string memory courseName,
        string memory issuerName,
        string memory issueDate,
        string memory certificateType,
        string memory tokenURI_,
        bytes32 contentHash
    ) external onlyAuthorized returns (uint256) {
        require(!usedHashes[contentHash], "Certificate already exists");

        uint256 tokenId = _nextTokenId++;
        _safeMint(recipient, tokenId);
        _setTokenURI(tokenId, tokenURI_);

        certificates[tokenId] = Certificate({
            recipientName: recipientName,
            courseName: courseName,
            issuerName: issuerName,
            issueDate: issueDate,
            certificateType: certificateType,
            contentHash: contentHash,
            revoked: false
        });

        usedHashes[contentHash] = true;

        emit CertificateMinted(
            tokenId,
            recipient,
            recipientName,
            courseName,
            issuerName,
            certificateType,
            contentHash
        );

        return tokenId;
    }

    function revokeCertificate(uint256 tokenId) external onlyAuthorized {
        require(tokenId < _nextTokenId, "Certificate does not exist");
        require(!certificates[tokenId].revoked, "Already revoked");
        certificates[tokenId].revoked = true;
        emit CertificateRevoked(tokenId);
    }

    function verifyCertificate(
        uint256 tokenId
    )
        external
        view
        returns (
            bool exists,
            bool revoked,
            string memory recipientName,
            string memory courseName,
            string memory issuerName,
            string memory issueDate,
            string memory certificateType,
            bytes32 contentHash
        )
    {
        if (tokenId >= _nextTokenId) {
            return (false, false, "", "", "", "", "", bytes32(0));
        }

        Certificate memory cert = certificates[tokenId];
        return (
            true,
            cert.revoked,
            cert.recipientName,
            cert.courseName,
            cert.issuerName,
            cert.issueDate,
            cert.certificateType,
            cert.contentHash
        );
    }

    function verifyByHash(bytes32 contentHash) external view returns (bool) {
        return usedHashes[contentHash];
    }

    function totalCertificates() external view returns (uint256) {
        return _nextTokenId;
    }

    function tokenURI(
        uint256 tokenId
    ) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(
        bytes4 interfaceId
    ) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
