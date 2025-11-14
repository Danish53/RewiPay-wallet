import { createAppKit } from '@reown/appkit/react'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, polygon, arbitrum, optimism, base, sepolia } from '@reown/appkit/networks'

// 1. Get projectId from https://cloud.reown.com
// const projectId = 'e6bf618a75c73dbf84cd5cab6e9eb7b7' // Free public project ID for testing
const projectId = 'ea1f872766006dc0fd3f8e25be55ed76' // claint se leni hai id

// 2. Create metadata
const metadata = {
  name: 'Rewi Pay',
  description: 'Crypto wallet and payment platform',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://rewipay.com',
  icons: ['https://avatars.githubusercontent.com/u/179229932']
}

// 3. Create Wagmi Adapter
export const wagmiAdapter = new WagmiAdapter({
  networks: [mainnet, polygon, arbitrum, optimism, base, sepolia],
  projectId,
})

// 4. Create modal
createAppKit({
  adapters: [wagmiAdapter],
  networks: [mainnet, polygon, arbitrum, optimism, base, sepolia],
  projectId,
  metadata,
  features: {
    analytics: true,
  }
})

export const config = wagmiAdapter.wagmiConfig
