import { FaWallet } from 'react-icons/fa';
import { useWallet } from '../hooks/useWallet';

function ConnectWalletButton({
  label = 'Connect',
  showIcon = false,
  className = 'btn',
  fullWidth = false,
  onConnect,
}) {
  const { shortAddress, isConnecting, error, connect, isConnected } = useWallet();

  const handleClick = async () => {
    if (isConnected || isConnecting) {
      return;
    }
    await connect();
    onConnect?.();
  };

  return (
    <div className={fullWidth ? 'w-full' : 'inline-block'}>
      <button
        type="button"
        className={`${className}${fullWidth ? ' w-full' : ''}`}
        onClick={handleClick}
        disabled={isConnecting}
        title={error || (isConnected ? shortAddress : undefined)}
        aria-label={error || (isConnected ? `Connected wallet ${shortAddress}` : label)}
      >
        {showIcon && !isConnected && <FaWallet className="mr-2 shrink-0" />}
        {isConnecting ? 'Connecting...' : isConnected ? shortAddress : label}
      </button>
    </div>
  );
}

export default ConnectWalletButton;
