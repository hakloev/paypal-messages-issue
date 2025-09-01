'use client';

import {FUNDING_SOURCES} from "@/app/_components/PayPalScript";
import {PayPalButtons, usePayPalScriptReducer} from "@paypal/react-paypal-js";

export function PayPalButton() {
  const [{ isPending }] = usePayPalScriptReducer();

  if (isPending) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      {FUNDING_SOURCES.map((source) => {
        return (
          <PayPalButtons
            key={source}
            fundingSource={source}
            style={{
              label: 'pay',
              color: 'gold',
              tagline: false,
              height: 44,
            }}
          />
        );
      })}
    </div>
  )
}
