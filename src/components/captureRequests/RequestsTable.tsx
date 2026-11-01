import { CapturedRequest } from '@/types/capture';
import { clx } from '@/utils/common';

type RequestsTable = {
  requests: CapturedRequest[] | undefined;
  onSelectRequest: (request: CapturedRequest) => void;
};

function formatCapturedAt(timestamp: number): string {
  return new Date(timestamp).toLocaleString();
}

function statusLabel(statusCode: number | undefined): string {
  return typeof statusCode === 'number' ? String(statusCode) : '-';
}

export default function RequestsTable({ requests, onSelectRequest }: RequestsTable) {
  return (
    <div className="mt-8 flow-root">
      <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
            <table className="min-w-full divide-y divide-white/10">
              <thead className="bg-white/5">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left text-sm font-semibold text-white">
                    Method
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-sm font-semibold text-white">
                    URL
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-sm font-semibold text-white">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-sm font-semibold text-white">
                    Source
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-sm font-semibold text-white">
                    Captured At
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-black/10">
                {requests === undefined && (
                  <tr>
                    <td className="px-4 py-6 text-sm text-gray-400" colSpan={6}>
                      Loading captured requests...
                    </td>
                  </tr>
                )}

                {requests !== undefined && requests.length === 0 && (
                  <tr>
                    <td className="px-4 py-6 text-sm text-gray-400" colSpan={6}>
                      No captured requests yet. Keep this extension enabled, use your app, then come back here.
                    </td>
                  </tr>
                )}

                {requests !== undefined && requests.length > 0 && (
                  <tr>
                    <td className="px-4 py-6 text-sm text-gray-400" colSpan={6}>
                      No captured requests match the current filters.
                    </td>
                  </tr>
                )}

                {requests?.map(request => (
                  <tr key={request.id}>
                    <td className="px-4 py-4 text-sm text-white">
                      <span
                        className={clx(
                          request.mocked ? 'bg-purple-500/20 text-purple-200' : 'bg-slate-500/20 text-slate-200',
                          'inline-flex items-center rounded-md px-2 py-1 font-mono text-xs font-semibold ring-1 ring-inset ring-white/10',
                        )}
                      >
                        {request.method}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-200">
                      <button
                        className="max-w-xl truncate font-mono cursor-pointer"
                        title={request.url}
                        onClick={() => onSelectRequest(request)}
                      >
                        {request.url}
                      </button>
                      {request.pageUrl && (
                        <p className="mt-1 max-w-xl truncate text-xs text-gray-500" title={request.pageUrl}>
                          From: {request.pageUrl}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-200">{statusLabel(request.statusCode)}</td>
                    <td className="px-4 py-4 text-sm text-gray-200">
                      <span className="capitalize">{request.source}</span>
                      {request.mocked && request.matchedRuleName && (
                        <p className="text-xs text-purple-300">Mocked by: {request.matchedRuleName}</p>
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-300">{formatCapturedAt(request.capturedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
