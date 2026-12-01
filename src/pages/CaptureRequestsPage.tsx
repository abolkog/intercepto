import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import useCapturedRequests from '@/hooks/useCapturedRequests';
import { INTERCEPTO_SELECTED_RULE_ID_KEY } from '@/constants';
import type { HttpMethod, RuleDraft } from '@/types/rule';
import { addRule } from '@/utils/ruleStorage';
import { TextField } from '@/components/ui/TextField';
import { SelectField } from '@/components/ui/SelectField';
import CaptureControl from '@/components/captureRequests/CaptureControl';
import RequestsTable from '@/components/captureRequests/RequestsTable';
import PreviewModal from '@/components/captureRequests/PreviewModal';
import { CapturedRequest } from '@/types/capture';

function toHttpMethod(method: string): HttpMethod {
  const normalizedMethod = method.toUpperCase();
  const methods: HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];
  return methods.includes(normalizedMethod as HttpMethod) ? (normalizedMethod as HttpMethod) : '*';
}

function deriveUrlMatch(url: string): string {
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}` || parsed.pathname || url;
  } catch {
    return url;
  }
}

function buildRuleName(method: string, urlMatch: string): string {
  return `Mock ${method.toUpperCase()} ${urlMatch}`;
}

function defaultResponseBody(responseBody: string | undefined): string {
  if (!responseBody || !responseBody.trim()) {
    return '{\n  \n}';
  }

  try {
    return JSON.stringify(JSON.parse(responseBody), null, 2);
  } catch {
    return responseBody;
  }
}

export default function CaptureRequestsPage() {
  const { requests } = useCapturedRequests();
  const navigate = useNavigate();

  const [creatingRequestId, setCreatingRequestId] = useState<string | null>(null);
  const [urlFilter, setUrlFilter] = useState('');
  const [methodFilter, setMethodFilter] = useState('ALL');
  const [selectedRequest, setSelectedRequest] = useState<CapturedRequest | undefined>(undefined);

  const normalizedUrlFilter = urlFilter.trim().toLowerCase();
  const methodOptions = useMemo(() => {
    if (!requests?.length) {
      return ['ALL'];
    }

    const methods = new Set(requests.map(request => request.method.toUpperCase()));
    return ['ALL', ...Array.from(methods).sort((a, b) => a.localeCompare(b))];
  }, [requests]);

  const filteredRequests = useMemo(() => {
    if (!requests) return undefined;

    return requests.filter(request => {
      const requestMethod = request.method.toUpperCase();
      const requestUrl = request.url.toLowerCase();
      const methodMatches = methodFilter === 'ALL' || requestMethod === methodFilter;
      const urlMatches = normalizedUrlFilter.length === 0 || requestUrl.includes(normalizedUrlFilter);
      return methodMatches && urlMatches;
    });
  }, [methodFilter, normalizedUrlFilter, requests]);

  const createAndEditRuleFromRequest = async (requestId: string) => {
    const request = requests?.find(item => item.id === requestId);
    if (!request) return;

    const urlMatch = deriveUrlMatch(request.url);
    const ruleDraft: RuleDraft = {
      name: buildRuleName(request.method, urlMatch),
      enabled: false,
      showNotifications: false,
      urlMatch,
      method: toHttpMethod(request.method),
      statusCode: request.statusCode ?? 200,
      delayMs: 0,
      responseBody: defaultResponseBody(request.responseBody),
      responseHeaders: {},
    };

    setCreatingRequestId(requestId);
    try {
      const createdRule = await addRule(ruleDraft);
      await chrome.storage.local.set({
        [INTERCEPTO_SELECTED_RULE_ID_KEY]: createdRule.id,
      });
      navigate('/');
    } finally {
      setCreatingRequestId(null);
    }
  };

  return (
    <>
      <CaptureControl />

      <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px_auto] sm:items-end">
          <TextField
            type="text"
            id="url-filter"
            label="Filter by URL"
            value={urlFilter}
            onChange={value => setUrlFilter(value)}
            placeholder="Contains..."
            className="px-3! py-2! text-sm"
          />

          <SelectField
            label="Filter by Method"
            id="method-filter"
            options={methodOptions.map(o => ({ label: o, value: o }))}
            value={methodFilter}
            onChange={value => setMethodFilter(value)}
            className="px-3! py-2! text-sm"
          />
        </div>
      </div>

      <RequestsTable
        requests={filteredRequests}
        onCreateRule={createAndEditRuleFromRequest}
        creatingRequestId={creatingRequestId}
        onSelectRequest={request => setSelectedRequest(request)}
      />

      <PreviewModal
        onClose={() => setSelectedRequest(undefined)}
        request={selectedRequest}
        onCreateRule={createAndEditRuleFromRequest}
      />
    </>
  );
}
