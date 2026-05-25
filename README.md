# CertChain - NFT Certificate Platform with AI Verification

A full-stack platform for issuing, verifying, and sharing blockchain-backed NFT certificates with AI-powered fake detection and LinkedIn integration.

## Features

### NFT Certificates
- Convert certificates into ERC-721 NFTs on Ethereum/Polygon
- Permanent ownership proof that is impossible to fake
- Support for: University certificates, Event participation, Workshops, Competitions

### AI Fake Certificate Detection
- **OCR Text Checking** - Analyzes extracted text for consistency and tampering artifacts
- **Signature Validation** - Detects signature authority indicators
- **Font Mismatch Detection** - Identifies suspicious font patterns and text layers
- **Image Tampering Detection** - Analyzes metadata for editing traces

### LinkedIn Integration
- Add certificates as LinkedIn credentials
- Share as LinkedIn posts with verification links
- Open Badge v2.0 standard support
- Verifiable credential URLs

### AI + Blockchain Combined
- Double-layer verification: AI analysis + blockchain proof
- Content hash verification against on-chain records
- Tamper-proof certificate storage

## Tech Stack

- **Frontend**: Next.js 16, TypeScript, Tailwind CSS
- **Smart Contracts**: Solidity, Hardhat, OpenZeppelin (ERC-721)
- **AI Detection**: Custom analysis engine (OCR, font, tampering, signature checks)
- **Blockchain**: Ethereum-compatible (ERC-721 NFT standard)
- **LinkedIn**: Open Badge v2.0, LinkedIn Share API

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Compile smart contracts
npx hardhat compile

# Deploy contracts (local network)
npx hardhat node
npx hardhat run scripts/deploy.ts --network localhost
```

Open [http://localhost:3000](http://localhost:3000) to use the application.

## Project Structure

```
certchain/
├── contracts/                 # Solidity smart contracts
│   └── CertificateNFT.sol     # ERC-721 certificate NFT
├── scripts/                   # Deployment scripts
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── page.tsx           # Landing page
│   │   ├── dashboard/         # Certificate dashboard
│   │   ├── mint/              # Mint new certificates
│   │   ├── verify/            # Verify certificates
│   │   ├── detect/            # AI fake detection
│   │   └── api/               # API routes
│   │       ├── certificates/  # CRUD operations
│   │       ├── verify/        # Verification endpoint
│   │       ├── detect/        # AI detection endpoint
│   │       ├── linkedin/      # LinkedIn integration
│   │       └── badges/        # Open Badge v2.0
│   ├── components/            # React components
│   ├── lib/                   # Business logic
│   │   ├── blockchain.ts      # Blockchain utilities
│   │   ├── ai-detection.ts    # AI analysis engine
│   │   ├── linkedin.ts        # LinkedIn/Open Badge
│   │   └── certificate-*.ts   # Certificate utilities
│   └── types/                 # TypeScript types
└── hardhat.config.ts          # Hardhat configuration
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/certificates` | List all certificates |
| POST | `/api/certificates` | Mint a new certificate |
| POST | `/api/verify` | Verify a certificate |
| POST | `/api/detect` | AI fake detection analysis |
| POST | `/api/linkedin` | LinkedIn sharing actions |
| GET | `/api/badges/[id]` | Open Badge v2.0 assertion |

## Smart Contract

The `CertificateNFT` contract (ERC-721) provides:
- Certificate minting with content hash verification
- Authorized issuer management
- Certificate revocation
- On-chain verification by token ID or content hash
- Full certificate metadata storage

## Deploy

Deploy on [Vercel](https://vercel.com) or any Node.js hosting platform:

```bash
npm run build
npm start
```
