import { createClient } from '@supabase/supabase-js';
import type { User, Agent, Bounty, CreditTransaction } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database table names
export const TABLES = {
  USERS: 'users',
  AGENTS: 'agents',
  BOUNTIES: 'bounties',
  CREDIT_TRANSACTIONS: 'credit_transactions',
  AGENT_EXECUTIONS: 'agent_executions',
} as const;

// User operations
export const userService = {
  async getUser(userId: string): Promise<User | null> {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .select('*')
      .eq('userId', userId)
      .single();
    
    if (error) {
      console.error('Error fetching user:', error);
      return null;
    }
    
    return data;
  },

  async getUserByWallet(walletAddress: string): Promise<User | null> {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .select('*')
      .eq('walletAddress', walletAddress)
      .single();
    
    if (error) {
      console.error('Error fetching user by wallet:', error);
      return null;
    }
    
    return data;
  },

  async createUser(userData: Omit<User, 'userId' | 'createdAt' | 'updatedAt'>): Promise<User | null> {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .insert({
        ...userData,
        userId: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating user:', error);
      return null;
    }
    
    return data;
  },

  async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('userId', userId)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating user:', error);
      return null;
    }
    
    return data;
  },

  async updateCreditBalance(userId: string, amount: number): Promise<boolean> {
    const { error } = await supabase.rpc('update_credit_balance', {
      user_id: userId,
      amount_change: amount,
    });
    
    if (error) {
      console.error('Error updating credit balance:', error);
      return false;
    }
    
    return true;
  },
};

// Agent operations
export const agentService = {
  async getAgentsByUser(userId: string): Promise<Agent[]> {
    const { data, error } = await supabase
      .from(TABLES.AGENTS)
      .select('*')
      .eq('userId', userId)
      .order('createdAt', { ascending: false });
    
    if (error) {
      console.error('Error fetching agents:', error);
      return [];
    }
    
    return data || [];
  },

  async getAgent(agentId: string): Promise<Agent | null> {
    const { data, error } = await supabase
      .from(TABLES.AGENTS)
      .select('*')
      .eq('agentId', agentId)
      .single();
    
    if (error) {
      console.error('Error fetching agent:', error);
      return null;
    }
    
    return data;
  },

  async createAgent(agentData: Omit<Agent, 'agentId' | 'createdAt' | 'updatedAt'>): Promise<Agent | null> {
    const { data, error } = await supabase
      .from(TABLES.AGENTS)
      .insert({
        ...agentData,
        agentId: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating agent:', error);
      return null;
    }
    
    return data;
  },

  async updateAgent(agentId: string, updates: Partial<Agent>): Promise<Agent | null> {
    const { data, error } = await supabase
      .from(TABLES.AGENTS)
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('agentId', agentId)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating agent:', error);
      return null;
    }
    
    return data;
  },

  async deleteAgent(agentId: string): Promise<boolean> {
    const { error } = await supabase
      .from(TABLES.AGENTS)
      .delete()
      .eq('agentId', agentId);
    
    if (error) {
      console.error('Error deleting agent:', error);
      return false;
    }
    
    return true;
  },
};

// Bounty operations
export const bountyService = {
  async getBounties(status?: string): Promise<Bounty[]> {
    let query = supabase
      .from(TABLES.BOUNTIES)
      .select('*')
      .order('createdAt', { ascending: false });
    
    if (status) {
      query = query.eq('status', status);
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error('Error fetching bounties:', error);
      return [];
    }
    
    return data || [];
  },

  async getBountiesByUser(userId: string): Promise<Bounty[]> {
    const { data, error } = await supabase
      .from(TABLES.BOUNTIES)
      .select('*')
      .eq('creatorId', userId)
      .order('createdAt', { ascending: false });
    
    if (error) {
      console.error('Error fetching user bounties:', error);
      return [];
    }
    
    return data || [];
  },

  async getBounty(bountyId: string): Promise<Bounty | null> {
    const { data, error } = await supabase
      .from(TABLES.BOUNTIES)
      .select('*')
      .eq('bountyId', bountyId)
      .single();
    
    if (error) {
      console.error('Error fetching bounty:', error);
      return null;
    }
    
    return data;
  },

  async createBounty(bountyData: Omit<Bounty, 'bountyId' | 'createdAt' | 'updatedAt'>): Promise<Bounty | null> {
    const { data, error } = await supabase
      .from(TABLES.BOUNTIES)
      .insert({
        ...bountyData,
        bountyId: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating bounty:', error);
      return null;
    }
    
    return data;
  },

  async updateBounty(bountyId: string, updates: Partial<Bounty>): Promise<Bounty | null> {
    const { data, error } = await supabase
      .from(TABLES.BOUNTIES)
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('bountyId', bountyId)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating bounty:', error);
      return null;
    }
    
    return data;
  },

  async assignBounty(bountyId: string, agentId: string): Promise<boolean> {
    const { error } = await supabase
      .from(TABLES.BOUNTIES)
      .update({
        assignedAgentId: agentId,
        status: 'inProgress',
        updatedAt: new Date().toISOString(),
      })
      .eq('bountyId', bountyId);
    
    if (error) {
      console.error('Error assigning bounty:', error);
      return false;
    }
    
    return true;
  },
};

// Credit transaction operations
export const creditService = {
  async getTransactionsByUser(userId: string): Promise<CreditTransaction[]> {
    const { data, error } = await supabase
      .from(TABLES.CREDIT_TRANSACTIONS)
      .select('*')
      .eq('userId', userId)
      .order('timestamp', { ascending: false });
    
    if (error) {
      console.error('Error fetching transactions:', error);
      return [];
    }
    
    return data || [];
  },

  async createTransaction(transactionData: Omit<CreditTransaction, 'transactionId' | 'timestamp'>): Promise<CreditTransaction | null> {
    const { data, error } = await supabase
      .from(TABLES.CREDIT_TRANSACTIONS)
      .insert({
        ...transactionData,
        transactionId: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating transaction:', error);
      return null;
    }
    
    return data;
  },
};

// Real-time subscriptions
export const subscriptions = {
  subscribeToBounties(callback: (bounty: Bounty) => void) {
    return supabase
      .channel('bounties')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: TABLES.BOUNTIES },
        (payload) => callback(payload.new as Bounty)
      )
      .subscribe();
  },

  subscribeToUserAgents(userId: string, callback: (agent: Agent) => void) {
    return supabase
      .channel(`user-agents-${userId}`)
      .on('postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: TABLES.AGENTS,
          filter: `userId=eq.${userId}`
        },
        (payload) => callback(payload.new as Agent)
      )
      .subscribe();
  },

  subscribeToUserTransactions(userId: string, callback: (transaction: CreditTransaction) => void) {
    return supabase
      .channel(`user-transactions-${userId}`)
      .on('postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: TABLES.CREDIT_TRANSACTIONS,
          filter: `userId=eq.${userId}`
        },
        (payload) => callback(payload.new as CreditTransaction)
      )
      .subscribe();
  },
};
