
use anchor_lang::prelude::*;

declare_id!("4uhvCiGtoEmp56ShYVQHnMiHFLr6wSoJMxGSAeUDoB4E");

#[program]
pub mod ogape {
    use super::*;

    pub fn initialize(_ctx: Context<Initialize>) -> Result<()> {
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
