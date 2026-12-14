import * as React from "react";
import { useSearchParams } from "react-router";
import { useDocumentTitle } from "@/lib/hooks";
import { useAdminData } from "../AdminApp";
import { api, describeError, type DesignRequestStatus, type DesignRequestSummary } from "../api";
import { Badge, Button, EmptyState, Input, Notice, PageHeader, Select, Skeleton, Textarea, useToast } from "../ui";
import { STATUS_LABEL, STATUS_TONE, formatDate } from "../format";

const TABS = [
  { value: null, label: "All" },
  { value: "new", label: "New" },
  { value: "quoted", label: "Quoted" },
  { value: "in_production", label: "In production" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
] as const;

const STATUSES: DesignRequestStatus[] = ["new", "quoted", "in_production", "completed", "cancelled"];

export default function DesignRequestsPage() {
  useDocumentTitle("Design requests — Studio");
  const { data } = useAdminData();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const status = params.get("status");
  const [query, setQuery] = React.useState("");
  const [search, setSearch] = React.useState("");
  const [result, setResult] = React.useState<{ total: number; requests: DesignRequestSummary[] } | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [reload, setReload] = React.useState(0);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setSearch(query.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  React.useEffect(() => {
    let cancelled = false;
    api.designRequests(search || null, status).then(
      (next) => !cancelled && (setResult(next), setError(null)),
      (e) => !cancelled && setError(describeError(e)),
    );
    return () => {
      cancelled = true;
    };
  }, [search, status, reload]);

  const update = React.useCallback(
    async (reference: string, change: { status?: DesignRequestStatus; note?: string }) => {
      try {
        await api.updateDesignRequest(reference, change);
        toast("Design request updated.");
        setReload((n) => n + 1);
      } catch (e) {
        toast(describeError(e));
      }
    },
    [toast],
  );

  return (
    <>
      <PageHeader title="Design requests" description="Custom designs sent from the studio. Open the mockup, quote it, and move it through to print." />
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.label}
              type="button"
              aria-pressed={status === tab.value}
              onClick={() => setParams(tab.value ? { status: tab.value } : {}, { replace: true })}
              className={`h-9 px-3 text-[13px] ${status === tab.value ? "bg-ink text-chalk" : "text-ink/70 hover:bg-ink/5"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <Input type="search" aria-label="Search design requests" placeholder="Reference, name or contact" value={query} onChange={(e) => setQuery(e.target.value)} className="lg:max-w-xs" />
      </div>
      {error && <Notice tone="negative">{error}</Notice>}
      {!result ? (
        <Skeleton className="h-64 w-full" />
      ) : result.requests.length === 0 ? (
        <EmptyState title={search || status ? "No requests match." : "No design requests yet."}>
          {search || status ? "Try another search or status." : "Requests appear here as soon as customers send a design from the studio."}
        </EmptyState>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {result.requests.map((request) => (
              <RequestCard key={request.id} request={request} locale={data.settings.locale} onUpdate={update} />
            ))}
          </div>
          <p className="mt-4 text-[13px] text-muted-foreground">
            {result.total} {result.total === 1 ? "request" : "requests"}
          </p>
        </>
      )}
    </>
  );
}

function RequestCard({ request, locale, onUpdate }: { request: DesignRequestSummary; locale: string; onUpdate: (reference: string, change: { status?: DesignRequestStatus; note?: string }) => Promise<void> }) {
  const [status, setStatus] = React.useState<DesignRequestStatus>(request.status);
  const [note, setNote] = React.useState(request.adminNote);
  const [saving, setSaving] = React.useState(false);
  const dirty = status !== request.status || note !== request.adminNote;

  const save = async () => {
    setSaving(true);
    try {
      await onUpdate(request.reference, { status, note });
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="grid gap-4 border border-ink/10 bg-chalk p-4 sm:grid-cols-[180px_1fr] sm:p-5">
      <div className="tone-bone flex items-center justify-center overflow-hidden border border-ink/10">
        {request.mockupUrl ? (
          <img src={request.mockupUrl} alt={`Mockup for ${request.reference}`} className="h-full w-full object-contain" />
        ) : (
          <span className="p-6 text-center text-[12px] text-muted-foreground">No mockup</span>
        )}
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tabular font-medium">{request.reference}</span>
          <Badge tone={STATUS_TONE[request.status]}>{STATUS_LABEL[request.status]}</Badge>
          <span className="text-[12px] text-muted-foreground">{formatDate(request.createdAt, locale)}</span>
        </div>
        <div className="grid gap-x-6 gap-y-1 text-[13px] sm:grid-cols-2">
          <p><span className="text-muted-foreground">Customer </span>{request.customerName}</p>
          <p><span className="text-muted-foreground">Contact </span>{request.contact}</p>
          <p><span className="text-muted-foreground">Quantity </span>{request.quantity}</p>
          <p><span className="text-muted-foreground">Piece </span>{request.garment} · {request.colour} · {request.printSide}</p>
          {request.designName && <p className="sm:col-span-2"><span className="text-muted-foreground">Design </span>{request.designName}</p>}
          {request.notes && <p className="sm:col-span-2"><span className="text-muted-foreground">Notes </span>{request.notes}</p>}
        </div>
        <div className="flex flex-col gap-2 border-t border-ink/10 pt-3 sm:flex-row sm:items-end">
          <label className="flex flex-col gap-1 text-[12px] text-muted-foreground">
            Status
            <Select value={status} onChange={(e) => setStatus(e.target.value as DesignRequestStatus)} className="w-44">
              {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
            </Select>
          </label>
          <label className="flex flex-1 flex-col gap-1 text-[12px] text-muted-foreground">
            Note to the team
            <Textarea rows={1} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Quoted GH₵…, sizes, deadline…" />
          </label>
          <Button onClick={save} disabled={!dirty || saving} loading={saving}>{saving ? "Saving…" : "Save"}</Button>
        </div>
      </div>
    </article>
  );
}
