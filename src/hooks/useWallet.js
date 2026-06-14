import { atom, getDefaultStore, useAtom } from 'jotai';
import { useCallback, useEffect } from 'react';

const walletStateAtom = atom({
  address: null,
  isConnecting: false,
  error: null,
});

const store = getDefaultStore();
let walletInitialized = false;

function shortenAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function getErrorMessage(err) {
  if (err?.code === 4001) {
    return 'Connection rejected. Please try again.';
  }
  return err?.message || 'Failed to connect wallet. Please try again.';
}

function initializeWallet() {
  if (walletInitialized || typeof window === 'undefined' || !window.ethereum) {
    return;
  }
  walletInitialized = true;

  window.ethereum
    .request({ method: 'eth_accounts' })
    .then((accounts) => {
      if (accounts.length > 0) {
        store.set(walletStateAtom, (prev) => ({ ...prev, address: accounts[0] }));
      }
    })
    .catch(() => {});

  window.ethereum.on('accountsChanged', (accounts) => {
    store.set(walletStateAtom, (prev) => ({
      ...prev,
      address: accounts.length > 0 ? accounts[0] : null,
      error: null,
    }));
  });
}

export function useWallet() {
  const [state, setState] = useAtom(walletStateAtom);

  useEffect(() => {
    initializeWallet();
  }, []);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, [setState]);

  const connect = useCallback(async () => {
    setState((prev) => ({ ...prev, error: null }));

    if (!window.ethereum) {
      setState((prev) => ({
        ...prev,
        error: 'MetaMask is not installed. Please install MetaMask to connect.',
      }));
      return;
    }

    setState((prev) => ({ ...prev, isConnecting: true, error: null }));

    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setState({
        address: accounts[0] ?? null,
        isConnecting: false,
        error: null,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isConnecting: false,
        error: getErrorMessage(err),
      }));
    }
  }, [setState]);

  return {
    address: state.address,
    shortAddress: state.address ? shortenAddress(state.address) : null,
    isConnecting: state.isConnecting,
    error: state.error,
    connect,
    clearError,
    isConnected: Boolean(state.address),
  };
}
