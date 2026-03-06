# Message Board - Solana Anchor Project 💬

## Description

This project is a simple decentralized **Message Board** built on the Solana blockchain using the Anchor framework.

The program allows users to publish messages that are permanently stored on the blockchain. Each message records the author, the content of the message, and the timestamp of when it was posted.

This project demonstrates basic concepts of Solana smart contract development such as:

* Program instructions
* Accounts
* Transactions
* Signers
* On-chain data storage

---

## Technologies Used

* Solana Blockchain
* Anchor Framework
* Rust
* TypeScript
* Solana Playground (for development and testing)

---

## Project Structure

```
message-board/
│
├── programs/
│   └── message_board/
│       └── src/
│           └── lib.rs
│
├── tests/
│   └── message_board.ts
│
├── client/
│   └── client.ts
│
└── README.md
```

---

## How It Works

The smart contract contains a function called:

```
post_message()
```

This function:

1. Creates a new account on the blockchain
2. Stores the author's public key
3. Saves the message text
4. Records the timestamp

Each message is stored in a `MessageAccount`.

---

## Data Structure

```
MessageAccount {
  author: Pubkey
  message: String
  timestamp: i64
}
```

---

## Running the Project

### 1. Install Dependencies

Make sure you have installed:

* Rust
* Solana CLI
* Anchor

### 2. Build the Program

```
anchor build
```

### 3. Deploy the Program

```
anchor deploy
```

### 4. Run Tests

```
anchor test
```

---

## Example Usage

A user can post a message to the blockchain using:

```
postMessage("Hello blockchain!")
```

After the transaction is confirmed, the message data can be fetched from the `MessageAccount`.

---

## Learning Goals

This project was created to practice:

* Building Solana programs with Anchor
* Creating and managing accounts
* Sending transactions
* Writing tests using TypeScript

---

## Author

Created as a learning project for Solana smart contract development.
