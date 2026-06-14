import { useEffect } from 'react';
import { useWallet } from '../hooks/useWallet';

function WalletErrorToast() {
  const { error, clearError } = useWallet();

  useEffect(() => {
    if (!error) {
      return undefined;
    }

    const timer = setTimeout(() => {
      clearError();
    }, 5000);

    return () => clearTimeout(timer);
  }, [error, clearError]);

  if (!error) {
    return null;
  }

  return (
    <div
      className="fixed top-20 right-4 z-[100] flex max-w-sm items-start gap-3 rounded-lg border border-red-200 bg-white px-4 py-3 text-sm text-red-700 shadow-lg"
      role="alert"
    >
      <p className="flex-1 leading-snug">{error}</p>
      <button
        type="button"
        onClick={clearError}
        className="shrink-0 text-lg leading-none text-red-400 hover:text-red-600"
        aria-label="Dismiss wallet error"
      >
        ×
      </button>
    </div>
  );
}

export default WalletErrorToast;
