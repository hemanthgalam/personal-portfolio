import React, { useState } from 'react';
import { trackEvent } from '../utils/telemetry';

const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers without the async clipboard API
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  }
};

interface CopyButtonProps {
  text: string;
  label: string;
  eventName: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ text, label, eventName }) => {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  return (
    <button
      type="button"
      className="btn btn-primary"
      onClick={async () => {
        const ok = await copyText(text);
        setState(ok ? 'copied' : 'failed');
        if (ok) trackEvent(eventName);
        window.setTimeout(() => setState('idle'), 2000);
      }}
    >
      <span aria-live="polite">
        {state === 'copied' ? '[ COPIED ]' : state === 'failed' ? '[ COPY FAILED ]' : `[ ${label} ]`}
      </span>
    </button>
  );
};

export default CopyButton;
