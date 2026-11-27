use anchor_lang::prelude::*;

// Placeholder id. Run `anchor keys sync` to replace it with your real one.
declare_id!("4Y6YWxqFZWV3WVjBLmVbgTdTYU2EHdgVUY2sf4eeUj4t");

#[program]
pub mod medcheck {
    use super::*;

    pub fn register_batch(
        ctx: Context<RegisterBatch>,
        batch_hash: [u8; 32],
        product: String,
        expiry: i64,
    ) -> Result<()> {
        require!(product.len() <= 64, MedCheckError::ProductTooLong);
        let b = &mut ctx.accounts.batch;
        b.manufacturer = ctx.accounts.manufacturer.key();
        b.batch_hash = batch_hash;
        b.product = product;
        b.expiry = expiry;
        b.recalled = false;
        b.registered_at = Clock::get()?.unix_timestamp;
        b.bump = ctx.bumps.batch;
        Ok(())
    }

    pub fn recall_batch(ctx: Context<RecallBatch>) -> Result<()> {
        ctx.accounts.batch.recalled = true;
        Ok(())
    }
}

#[derive(Accounts)]
#[instruction(batch_hash: [u8; 32])]
pub struct RegisterBatch<'info> {
    #[account(
        init,
        payer = manufacturer,
        space = 8 + Batch::INIT_SPACE,
        seeds = [b"batch", batch_hash.as_ref()],
        bump
    )]
    pub batch: Account<'info, Batch>,
    #[account(mut)]
    pub manufacturer: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct RecallBatch<'info> {
    #[account(mut, has_one = manufacturer)]
    pub batch: Account<'info, Batch>,
    pub manufacturer: Signer<'info>,
}

#[account]
#[derive(InitSpace)]
pub struct Batch {
    pub manufacturer: Pubkey,
    pub batch_hash: [u8; 32],
    #[max_len(64)]
    pub product: String,
    pub expiry: i64,
    pub recalled: bool,
    pub registered_at: i64,
    pub bump: u8,
}

#[error_code]
pub enum MedCheckError {
    #[msg("Product name must be 64 bytes or fewer")]
    ProductTooLong,
}
