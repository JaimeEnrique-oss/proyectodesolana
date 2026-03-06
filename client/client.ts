import * as web3 from "@solana/web3.js";
import * as anchor from "@coral-xyz/anchor";
import * as anchor from "@coral-xyz/anchor";
import type { MessageBoard } from "../target/types/message_board";

// Configure the client to use the local cluster
anchor.setProvider(anchor.AnchorProvider.env());

const program = anchor.workspace.MessageBoard as anchor.Program<MessageBoard>;


const provider = anchor.AnchorProvider.env();
anchor.setProvider(provider);

const program = anchor.workspace.MessageBoard;

async function main() {

  const messageAccount = anchor.web3.Keypair.generate();

  const message = "Mensaje enviado desde el cliente";

  const tx = await program.methods
    .postMessage(message)
    .accounts({
      messageAccount: messageAccount.publicKey,
      user: provider.wallet.publicKey,
      systemProgram: anchor.web3.SystemProgram.programId,
    })
    .signers([messageAccount])
    .rpc();

  console.log("Transacción:", tx);

  const account = await program.account.messageAccount.fetch(
    messageAccount.publicKey
  );

  console.log("Autor:", account.author.toBase58());
  console.log("Mensaje:", account.message);
  console.log("Timestamp:", account.timestamp.toString());
}

main();