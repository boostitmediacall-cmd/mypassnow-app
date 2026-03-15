export interface CheckoutResult {
  url?: string;
  error?: string;
  rawStatus: number;
  rawBody: string;
}

export async function callCheckout(priceId: string): Promise<CheckoutResult> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  const response = await fetch(`${supabaseUrl}/functions/v1/create-payment-intent`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${supabaseAnonKey}`,
      'Apikey': supabaseAnonKey,
    },
    body: JSON.stringify({
      priceId,
      successUrl: `${window.location.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${window.location.origin}/cancel`,
    }),
  });

  const rawBody = await response.text();

  let parsed: Record<string, unknown> = {};
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    // not JSON
  }

  return {
    url: parsed.url as string | undefined,
    error: parsed.error as string | undefined,
    rawStatus: response.status,
    rawBody,
  };
}

export async function redirectToCheckout(priceId: string): Promise<void> {
  const result = await callCheckout(priceId);
  if (!result.url || result.error) {
    throw new Error(result.error || `HTTP ${result.rawStatus}: ${result.rawBody}`);
  }
  window.location.href = result.url;
}
