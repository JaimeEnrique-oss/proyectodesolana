use anchor_lang::prelude::*;

declare_id!("11111111111111111111111111111111");

#[program]
pub mod message_board {
    use super::*;

    pub fn post_message(ctx: Context<PostMessage>, message: String) -> Result<()> {
        let message_account = &mut ctx.accounts.message_account;

        message_account.author = *ctx.accounts.user.key;
        message_account.message = message;
        message_account.timestamp = Clock::get()?.unix_timestamp;

        Ok(())
    }
}

#[derive(Accounts)]
pub struct PostMessage<'info> {

    #[account(
        init,
        payer = user,
        space = 8 + 32 + 4 + 280 + 8
    )]
    pub message_account: Account<'info, MessageAccount>,

    #[account(mut)]
    pub user: Signer<'info>,

    pub system_program: Program<'info, System>,
}

#[account]
pub struct MessageAccount {
    pub author: Pubkey,
    pub message: String,
    pub timestamp: i64,
}