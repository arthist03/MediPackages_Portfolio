// Razorpay Checkout Helper
// Loads Razorpay script and opens checkout for subscription payments.

declare global {
  interface Window {
    Razorpay: any;
  }
}

let scriptLoaded = false;

export function loadRazorpayScript(): Promise<void> {
  if (scriptLoaded) return Promise.resolve();

  return new Promise((resolve, reject) => {
    if (document.getElementById('razorpay-checkout-js')) {
      scriptLoaded = true;
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.id = 'razorpay-checkout-js';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      scriptLoaded = true;
      resolve();
    };
    script.onerror = () => reject(new Error('Failed to load Razorpay script'));
    document.head.appendChild(script);
  });
}

interface CheckoutOptions {
  subscriptionId: string;
  razorpayKeyId: string;
  userEmail: string;
  userName: string;
  onSuccess: (response: { razorpay_payment_id: string; razorpay_subscription_id: string; razorpay_signature: string }) => void;
  onDismiss?: () => void;
}

export async function openCheckout(options: CheckoutOptions) {
  await loadRazorpayScript();

  const rzpOptions = {
    key: options.razorpayKeyId,
    subscription_id: options.subscriptionId,
    name: 'MediPackages',
    description: 'Pro Subscription — ₹99/month',
    prefill: {
      email: options.userEmail,
      name: options.userName,
    },
    theme: {
      color: '#0052D4',
    },
    handler: options.onSuccess,
    modal: {
      ondismiss: options.onDismiss || (() => {}),
      confirm_close: true,
    },
    notes: {
      plan: 'MediPackages Pro Monthly',
    },
  };

  const rzp = new window.Razorpay(rzpOptions);
  rzp.open();
}

export async function createSubscription(uid: string, email: string, name: string) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
  const response = await fetch(`${baseUrl}/api/create-subscription`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uid, email, name }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create subscription');
  }

  return response.json();
}

export async function cancelSubscription(uid: string) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
  const response = await fetch(`${baseUrl}/api/cancel-subscription`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uid }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to cancel subscription');
  }

  return response.json();
}

export async function fetchSubscriptionDetails(uid: string) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
  const response = await fetch(`${baseUrl}/api/subscription-details`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uid }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch subscription details');
  }

  return response.json();
}
