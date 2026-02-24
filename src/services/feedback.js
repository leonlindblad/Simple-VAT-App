const FEEDBACK_WEBHOOK = import.meta.env.VITE_FEEDBACK_WEBHOOK_URL;

export const sendFeedback = async (payload) => {
  if (!FEEDBACK_WEBHOOK) {
    return {
      ok: false,
      reason: 'missing_webhook'
    };
  }

  const response = await fetch(FEEDBACK_WEBHOOK, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      ...payload,
      createdAt: new Date().toISOString(),
      app: 'simple-vat-app'
    })
  });

  return {
    ok: response.ok,
    reason: response.ok ? null : `http_${response.status}`
  };
};
