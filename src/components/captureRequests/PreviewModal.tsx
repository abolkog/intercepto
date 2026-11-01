import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { CapturedRequest } from '@/types/capture';
import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
import { aura } from '@uiw/codemirror-theme-aura';

import Button from '../ui/Button';
import { TextField } from '../ui/TextField';

type PreviewModalProps = {
  onClose: VoidFunction;
  request: CapturedRequest | undefined;
  onCreateRule: (requestId: string) => void;
};

export default function PreviewModal({ onClose, request, onCreateRule }: PreviewModalProps) {
  const noop = () => {};

  const formatBody = (request: CapturedRequest) => {
    if (!request.responseBody) return '';
    try {
      const parsed = JSON.parse(request.responseBody);
      return JSON.stringify(parsed, null, 2);
    } catch {
      return '';
    }
  };

  return (
    <Dialog open={!!request} onClose={onClose} className="relative z-20">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      />

      <div className="fixed inset-0 z-20 overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="w-full lg:max-w-7xl relative transform overflow-hidden rounded-lg bg-gray-800 px-4 pt-5 pb-4 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:p-6 data-closed:sm:translate-y-0 data-closed:sm:scale-95"
          >
            {request && (
              <>
                <DialogTitle as="h3" className="text-base font-semibold text-white">
                  Preview Request
                </DialogTitle>

                <div className="relative flex h-full flex-col overflow-y-auto bg-gray-800 shadow-xl after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-white/10">
                  <div className="flex-1">
                    <div className="space-y-6 py-6 px-6 sm:space-y-0  sm:py-0">
                      <TextField
                        id="url"
                        label="URL"
                        variant="secondary"
                        value={request.url}
                        readOnly
                        onChange={noop}
                      />

                      <div className="grid grid-cols-3 space-x-10">
                        <TextField
                          id="method"
                          label="HTTP Method"
                          variant="secondary"
                          value={request.method}
                          readOnly
                          onChange={noop}
                        />

                        <TextField
                          id="statusCode"
                          label="Status Code"
                          type="number"
                          value={request.statusCode ?? 0}
                          onChange={noop}
                          readOnly
                        />
                      </div>

                      <div className="space-y-2 py-4 ">
                        <div className="flex items-center justify-between">
                          <label htmlFor="responseBody" className="block text-sm font-medium text-gray-400">
                            Response Body
                          </label>
                        </div>
                        <div className="text-sm">
                          <CodeMirror
                            readOnly
                            id="body"
                            value={formatBody(request)}
                            height="600px"
                            extensions={[json()]}
                            theme={aura}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="shrink-0 border-t border-white/10 px-4 py-5 sm:px-6">
                    <div className="flex justify-end space-x-3">
                      <Button variant="secondary" onClick={onClose}>
                        Cancel
                      </Button>
                      <Button onClick={() => onCreateRule(request.id)}>Create Rule</Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
