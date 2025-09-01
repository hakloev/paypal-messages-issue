'use client';

import {PayPalButton} from "@/app/_components/PayPalButton";
import {useEffect, useState} from "react";
import {DISPATCH_ACTION, usePayPalScriptReducer} from "@paypal/react-paypal-js";
import {PayPalMessage} from "@/app/_components/PayPalMessage";
import {CountrySelect} from "@/app/_components/CountrySelect";

export const PAYPAL_CLIENT_CONFIG = {
  'NO': { clientId: process.env.NEXT_PUBLIC_NO_PAYPAL_CLIENT_ID as string, currency: 'NOK', country: 'NO' },
  'US': { clientId: process.env.NEXT_PUBLIC_US_PAYPAL_CLIENT_ID as string, currency: 'USD', country: 'US' },
}

export type Config = typeof PAYPAL_CLIENT_CONFIG[keyof typeof PAYPAL_CLIENT_CONFIG];

function usePayPalScriptOptions({ config }: { config: Config | undefined }) {
  const [{ options, isPending }, dispatch] = usePayPalScriptReducer();

  useEffect(() => {
    if (!config) {
      return
    }

    const changed = options.clientId !== config.clientId || options.currency !== config.currency;

    if (changed && !isPending) {
      dispatch({
        type: DISPATCH_ACTION.RESET_OPTIONS,
        value: {
          ...options,
          clientId: config.clientId,
          currency: config.currency,
          buyerCountry: config.country
        },
      });
    }
  }, [config, isPending, options]);
}

export function PayPalContainer() {
  const [config, setConfig] = useState<Config>()
  usePayPalScriptOptions({ config })

  return (
    <>
      <CountrySelect onChange={(value) => setConfig(PAYPAL_CLIENT_CONFIG[value])}/>
      <h1>Buttons:</h1>
      <PayPalButton />
      <h1>Messaging:</h1>
      <PayPalMessage config={config}/>
    </>
  )
}
