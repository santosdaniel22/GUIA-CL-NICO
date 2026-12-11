declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackInitiateCheckout(planName: string, value: number): void {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: planName,
        content_category: 'Guia Clínico das 5 Feridas Emocionais',
        currency: 'BRL',
        value,
      });
    }
  } catch {
    // Evita falhas caso o navegador ou extensões bloqueiem scripts de rastreamento
  }
}
