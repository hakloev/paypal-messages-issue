'use client'
import {PayPalMessages, usePayPalScriptReducer} from "@paypal/react-paypal-js";
import {Config} from "@/app/_components/PayPalContainer";

export function PayPalMessage({ config }: { config: Config | undefined }) {
  const [{ isPending }] = usePayPalScriptReducer();

  if (isPending || config?.country !== 'US') {
    return <p>N/A</p>;
  }

  return <PayPalMessages style={{ layout: 'text' }} amount="450.00" />;
}
