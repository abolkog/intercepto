import { useEffect, useState } from 'react';
import { INTERCEPTO_CAPTURE_ENABLED_KEY } from '@/constants';
import useCapturedRequests from '@/hooks/useCapturedRequests';
import Button from '../ui/Button';
import { clx } from '@/utils/common';

export default function CaptureControl() {
  const { requests, clearAll } = useCapturedRequests();
  const [captureEnabled, setCaptureEnabled] = useState(false);
  const hasRequests = (requests?.length ?? 0) > 0;

  const toggleCapture = async () => {
    await chrome.storage.local.set({ [INTERCEPTO_CAPTURE_ENABLED_KEY]: !captureEnabled });
  };

  useEffect(() => {
    void chrome.storage.local.get(INTERCEPTO_CAPTURE_ENABLED_KEY).then(data => {
      setCaptureEnabled(data[INTERCEPTO_CAPTURE_ENABLED_KEY] === true);
    });

    const listener = (changes: { [key: string]: chrome.storage.StorageChange }, areaName: string) => {
      if (areaName !== 'local' || !changes[INTERCEPTO_CAPTURE_ENABLED_KEY]) return;
      setCaptureEnabled(changes[INTERCEPTO_CAPTURE_ENABLED_KEY].newValue === true);
    };

    chrome.storage.onChanged.addListener(listener);
    return () => chrome.storage.onChanged.removeListener(listener);
  }, []);

  return (
    <div className="sm:flex sm:items-center sm:justify-between">
      <div className="sm:flex-auto">
        <div className="flex items-center gap-3">
          <h1 className="text-base font-semibold text-white">Capture Requests</h1>
          <span
            className={clx(
              captureEnabled ? 'bg-emerald-500/20 text-emerald-200' : 'bg-slate-500/20 text-slate-300',
              'inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset ring-white/10',
            )}
          >
            <span
              className={clx(
                captureEnabled ? 'bg-emerald-300 shadow-[0_0_8px_#6ee7b7]' : 'bg-slate-400',
                'mr-2 inline-block size-1.5 rounded-full',
              )}
            />
            {captureEnabled ? 'Capturing ON' : 'Capturing OFF'}
          </span>
        </div>
        <p className="mt-2 text-sm text-gray-300">Requests captured from active tabs where Intercepto is injected.</p>
      </div>
      <div className="mt-4 sm:mt-0 sm:ml-16 flex gap-2">
        <Button onClick={toggleCapture}>{captureEnabled ? 'Stop Capturing' : 'Start Capturing'}</Button>
        <Button variant="secondary" onClick={clearAll} disabled={!hasRequests}>
          Clear Captured Requests
        </Button>
      </div>
    </div>
  );
}
