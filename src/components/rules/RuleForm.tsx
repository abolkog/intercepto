import { useState } from 'react';
import { DialogTitle } from '@headlessui/react';
import { XMarkIcon, XCircleIcon, CodeBracketIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import CodeMirror, { EditorView } from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
import { aura } from '@uiw/codemirror-theme-aura';

import { HTTP_METHODS } from '@/constants';
import { Rule, RuleDraft } from '@/types/rule';
import { TextField } from '../ui/TextField';
import { SelectField } from '../ui/SelectField';
import Toggle from '../ui/Toggle';
import Tooltip from '../ui/Tooltip';
import Button from '../ui/Button';

type RuleFormProps = {
  initialRule?: Rule;
  groups?: string[];
  onSave: (draft: RuleDraft) => void;
  onCancel: () => void;
};

const emptyDraft: RuleDraft = {
  name: '',
  group: '',
  enabled: true,
  showNotifications: true,
  urlMatch: '',
  method: '*',
  statusCode: 200,
  delayMs: 0,
  responseBody: '{\n  \n}',
  responseHeaders: {},
};

const responseBodyAriaLabel = EditorView.contentAttributes.of({ 'aria-label': 'Response Body' });

export default function RuleForm({ initialRule, groups = [], onSave, onCancel }: RuleFormProps) {
  const [draft, setDraft] = useState<RuleDraft>(
    initialRule ? { ...initialRule, group: initialRule.group ?? '' } : emptyDraft,
  );
  const [activeResponseTab, setActiveResponseTab] = useState<'body' | 'headers'>('body');
  const [headerRows, setHeaderRows] = useState(() =>
    Object.entries(initialRule?.responseHeaders ?? {}).map(([name, value]) => ({ name, value })),
  );
  const [error, setError] = useState<string | null>(null);
  const isEditing = !!initialRule;

  const handleSubmit = (event: React.SubmitEvent) => {
    event.preventDefault();
    setError(null);
    if (!draft.name.trim()) {
      setError('Rule name is required');
      return;
    }

    if (!draft.urlMatch.trim()) {
      setError('URL match is required');
      return;
    }

    if (!Number.isInteger(draft.statusCode) || draft.statusCode < 100 || draft.statusCode > 599) {
      setError('Status code must be an integer between 100 and 599.');
      return;
    }

    if (!formatBody()) return;

    const headers = new Headers();
    try {
      headerRows.forEach(({ name, value }) => {
        const trimmedName = name.trim();
        if (trimmedName) headers.set(trimmedName, value);
      });
    } catch {
      setError('Response headers contain an invalid name or value');
      return;
    }

    const responseHeaders: Record<string, string> = {};
    headers.forEach((value, name) => {
      responseHeaders[name] = value;
    });

    const group = draft.group?.trim();
    onSave({
      ...draft,
      name: draft.name.trim() || draft.urlMatch,
      group: group ? group : undefined,
      responseHeaders,
    });
  };

  const update = <K extends keyof RuleDraft>(key: K, value: RuleDraft[K]) => {
    setDraft(prev => ({ ...prev, [key]: value }));
  };

  const formatBody = () => {
    try {
      const parsed = JSON.parse(draft.responseBody);
      update('responseBody', JSON.stringify(parsed, null, 2));
      setError(null);
      return true;
    } catch {
      setError('Response body is not valid JSON');
      return false;
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex h-full flex-col overflow-y-auto bg-gray-800 shadow-xl after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-white/10"
    >
      <div className="flex-1">
        {/* Header */}
        <div className="bg-gray-800/50 px-4 py-6 sm:px-6">
          <div className="flex items-start justify-between space-x-3">
            <div className="space-y-1">
              <DialogTitle className="text-base font-semibold text-white">
                {isEditing ? 'Edit rule' : 'New rule'}
              </DialogTitle>
              <p className="text-sm text-gray-400">Mock the response for requests that match a URL</p>
            </div>
            <div className="flex h-7 items-center">
              <button
                type="button"
                onClick={onCancel}
                className="relative rounded-md text-gray-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
              >
                <span className="absolute -inset-2.5" />
                <span className="sr-only">Close panel</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-md bg-red-500/15 p-4 outline outline-red-500/25">
            <div className="flex">
              <div className="shrink-0">
                <XCircleIcon aria-hidden="true" className="size-5 text-red-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-200">There was error processing your submission</h3>
                <div className="mt-2 text-sm text-red-200/80">
                  <ul role="list" className="list-disc space-y-1 pl-5">
                    <li>{error}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Divider container */}
        <div className="space-y-6 py-6 px-6 sm:space-y-0  sm:py-0">
          <div className="grid grid-cols-2 space-x-10">
            {/* Rule name */}
            <TextField
              id="name"
              label="Rule Name"
              value={draft.name}
              onChange={value => update('name', value)}
              placeholder="e.g. Mock empty cart"
            />

            {/* Rule Group */}
            <SelectField
              id="group"
              label="Group"
              value={draft.group ?? ''}
              onChange={value => update('group', value)}
              options={[{ label: 'No Group', value: '' }, ...groups.map(group => ({ label: group, value: group }))]}
            />
          </div>

          {/* url */}
          <TextField
            id="urlMatch"
            label="URL Contains"
            variant="secondary"
            value={draft.urlMatch}
            onChange={value => update('urlMatch', value)}
            placeholder="/cart"
            description="Substring match on the full request URL. /api/cart matches https://shop.com/api/cart?id=2"
          />

          <div className="grid grid-cols-3 space-x-10">
            {/* method */}
            <SelectField
              id="method"
              label="HTTP Method"
              value={draft.method}
              onChange={value => update('method', value as RuleDraft['method'])}
              options={HTTP_METHODS.map(m => ({ label: m === '*' ? 'Any' : m, value: m }))}
            />

            {/* statusCode */}
            <TextField
              id="statusCode"
              label="Status Code"
              type="number"
              value={draft.statusCode}
              onChange={value => update('statusCode', Number(value))}
              placeholder="200"
              min={100}
              max={599}
            />

            {/* Delay */}
            <TextField
              id="delay"
              label="Delay"
              type="number"
              value={draft.delayMs ?? 0}
              onChange={value => update('delayMs', Number(value))}
              placeholder="0"
              min={0}
              description="Add delay to the response. Value is in milliseconds"
            />
          </div>

          {/* response body and headers */}
          <div className="space-y-2 py-4 ">
            <div role="tablist" aria-label="Mock response" className="flex items-center gap-1 border-b border-white/10">
              <button
                id="response-body-tab"
                type="button"
                role="tab"
                aria-selected={activeResponseTab === 'body'}
                aria-controls="response-body-panel"
                onClick={() => setActiveResponseTab('body')}
                className={`border-b-2 px-3 py-2 text-sm font-medium ${activeResponseTab === 'body' ? 'border-purple-400 text-white' : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                Body
              </button>
              <button
                id="response-headers-tab"
                type="button"
                role="tab"
                aria-selected={activeResponseTab === 'headers'}
                aria-controls="response-headers-panel"
                onClick={() => setActiveResponseTab('headers')}
                className={`border-b-2 px-3 py-2 text-sm font-medium ${activeResponseTab === 'headers' ? 'border-purple-400 text-white' : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                Headers
              </button>
            </div>
            {activeResponseTab === 'body' ? (
              <div id="response-body-panel" role="tabpanel" aria-labelledby="response-body-tab">
                <div className="flex items-center justify-between py-2">
                  <label htmlFor="responseBody" className="block text-sm font-medium text-gray-400">
                    Response Body
                  </label>
                  <Tooltip content="Format JSON" position="left">
                    <button type="button" onClick={formatBody} className="cursor-pointer" aria-label="Format JSON">
                      <CodeBracketIcon className="size-4 text-white" />
                    </button>
                  </Tooltip>
                </div>
                <div className="text-sm">
                  <CodeMirror
                    id="responseBody"
                    value={draft.responseBody}
                    height="500px"
                    extensions={[json(), responseBodyAriaLabel]}
                    theme={aura}
                    onChange={value => update('responseBody', value)}
                  />
                </div>
              </div>
            ) : (
              <div
                id="response-headers-panel"
                role="tabpanel"
                aria-labelledby="response-headers-tab"
                className="space-y-3 py-3"
              >
                {headerRows.map((row, index) => (
                  <div key={index} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-2">
                    <div>
                      <label
                        htmlFor={`response-header-name-${index}`}
                        className="block text-xs font-medium text-gray-400"
                      >
                        Header name
                      </label>
                      <input
                        id={`response-header-name-${index}`}
                        value={row.name}
                        onChange={event =>
                          setHeaderRows(rows =>
                            rows.map((item, rowIndex) =>
                              rowIndex === index ? { ...item, name: event.target.value } : item,
                            ),
                          )
                        }
                        placeholder="Cache-Control"
                        className="mt-1 block w-full rounded-md bg-white/5 px-3 py-2 text-sm text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus-visible:outline-2 focus-visible:outline-purple-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`response-header-value-${index}`}
                        className="block text-xs font-medium text-gray-400"
                      >
                        Value
                      </label>
                      <input
                        id={`response-header-value-${index}`}
                        value={row.value}
                        onChange={event =>
                          setHeaderRows(rows =>
                            rows.map((item, rowIndex) =>
                              rowIndex === index ? { ...item, value: event.target.value } : item,
                            ),
                          )
                        }
                        placeholder="no-cache"
                        className="mt-1 block w-full rounded-md bg-white/5 px-3 py-2 text-sm text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus-visible:outline-2 focus-visible:outline-purple-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setHeaderRows(rows => rows.filter((_, rowIndex) => rowIndex !== index))}
                      className="mb-1 rounded p-2 text-gray-400 hover:text-white focus-visible:outline-2 focus-visible:outline-purple-500"
                      aria-label={`Remove header ${row.name || index + 1}`}
                    >
                      <TrashIcon aria-hidden="true" className="size-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setHeaderRows(rows => [...rows, { name: '', value: '' }])}
                  className="inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm font-medium text-purple-300 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-purple-500"
                >
                  <PlusIcon aria-hidden="true" className="size-4" />
                  Add header
                </button>
              </div>
            )}
          </div>

          {/* Enable/Disable */}
          <div className="flex justify-between py-4 ">
            <label htmlFor="enabled" className="block text-sm font-medium text-gray-400">
              Enable this rule
            </label>
            <Toggle checked={draft.enabled} onChange={checked => update('enabled', checked)} name="enabled" />
          </div>

          <div className="flex justify-between py-4 ">
            <label htmlFor="showNotifications" className="block text-sm font-medium text-gray-400">
              Show notification when the rule is triggered
            </label>
            <Toggle
              checked={draft.showNotifications}
              onChange={checked => update('showNotifications', checked)}
              name="showNotifications"
            />
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="shrink-0 border-t border-white/10 px-4 py-5 sm:px-6">
        <div className="flex justify-end space-x-3">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">Save Rule</Button>
        </div>
      </div>
    </form>
  );
}
