import { BackendError, backendConfigured, call, supabase } from "@/lib/supabase";

// A finished studio design becomes a request the shop can quote and print.
// With Supabase configured the mockup is uploaded and the request is written by
// storefront_create_design_request(); without it the request is kept in this
// browser so the demo (and the demo dashboard) still work end to end.

export const DESIGN_BUCKET = "design-mockups";
const DEMO_KEY = "tlr:design-requests:v1";

export type DesignRequestStatus = "new" | "quoted" | "in_production" | "completed" | "cancelled";

export interface DesignRequestInput {
  name: string;
  contact: string;
  quantity: number;
  notes: string;
  designName: string;
  garment: string;
  colour: string;
  side: "front" | "back";
  mockupDataUrl: string | null;
}

export interface DesignRequestSummary {
  id: string;
  reference: string;
  status: DesignRequestStatus;
  customerName: string;
  contact: string;
  quantity: number;
  notes: string;
  adminNote: string;
  designName: string;
  garment: string;
  colour: string;
  printSide: string;
  mockupUrl: string | null;
  mockupPath: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DesignRequestResult {
  reference: string;
  status: string;
  mode: "live" | "demo";
}

function reference() {
  return "TLR-" + Date.now().toString(36).toUpperCase().slice(-6);
}

export function readDemoDesignRequests(): DesignRequestSummary[] {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as DesignRequestSummary[]) : [];
  } catch {
    return [];
  }
}

export function saveDemoDesignRequests(requests: DesignRequestSummary[]) {
  try {
    localStorage.setItem(DEMO_KEY, JSON.stringify(requests.slice(0, 200)));
  } catch {
    // Storage blocked or full: the demo keeps working for this page view only.
  }
}

export async function submitDesignRequest(input: DesignRequestInput): Promise<DesignRequestResult> {
  const quantity = Math.max(1, Math.round(input.quantity) || 1);

  if (!backendConfigured || !supabase) {
    const now = new Date().toISOString();
    const request: DesignRequestSummary = {
      id: crypto.randomUUID(),
      reference: reference(),
      status: "new",
      customerName: input.name,
      contact: input.contact,
      quantity,
      notes: input.notes,
      adminNote: "",
      designName: input.designName,
      garment: input.garment,
      colour: input.colour,
      printSide: input.side,
      mockupUrl: input.mockupDataUrl,
      mockupPath: null,
      createdAt: now,
      updatedAt: now,
    };
    saveDemoDesignRequests([request, ...readDemoDesignRequests()]);
    return { reference: request.reference, status: request.status, mode: "demo" };
  }

  let mockupUrl: string | null = null;
  let mockupPath: string | null = null;
  if (input.mockupDataUrl) {
    const blob = await (await fetch(input.mockupDataUrl)).blob();
    const path = `requests/${crypto.randomUUID()}.png`;
    const { error } = await supabase.storage.from(DESIGN_BUCKET).upload(path, blob, {
      contentType: "image/png",
      cacheControl: "31536000",
      upsert: false,
    });
    if (error) throw new BackendError({ message: error.message || "upload_failed" });
    mockupUrl = supabase.storage.from(DESIGN_BUCKET).getPublicUrl(path).data.publicUrl;
    mockupPath = path;
  }

  const result = await call<{ reference: string; status: string }>("storefront_create_design_request", {
    p_customer_name: input.name,
    p_contact: input.contact,
    p_quantity: quantity,
    p_notes: input.notes,
    p_design_name: input.designName,
    p_garment: input.garment,
    p_colour: input.colour,
    p_print_side: input.side,
    p_mockup_url: mockupUrl,
    p_mockup_path: mockupPath,
  });

  return { ...result, mode: "live" };
}
