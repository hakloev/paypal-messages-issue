'use client';

import {PayPalScriptProvider} from "@paypal/react-paypal-js";
import {PropsWithChildren} from "react";
import {FUNDING_SOURCE} from "@paypal/paypal-js";

export const FUNDING_SOURCES: FUNDING_SOURCE[] = ['paypal', 'paylater']

export function PayPalScript(props: PropsWithChildren) {
  return (
    <PayPalScriptProvider
      deferLoading
      options={{
        clientId: '',
        enableFunding: FUNDING_SOURCES,
        components: ['buttons', 'messages'],
        // debug: true
    }}>
      {props.children}
    </PayPalScriptProvider>
  )
}
