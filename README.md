This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

### Summary

This repo demonstrates an issue with `<PayPalScriptProvider />` and `<PayPalMessages />` when using multiple PayPal accounts and resetting options (`clientId`) on country change, after `<PayPalMessages />` has been mounted and then removed.

**How to reproduce:**
1. App starts with a top-level `<PayPalScriptProvider />`, configured with no `clientId`, and `deferLoading={true}`.
2. Select `US` from the dropdown → triggers `RESET_OPTIONS` with `clientId` and `currency`.
3. Change the country again, this time to `NO` → triggers another `RESET_OPTIONS` with new values.
4. See the console and/or modal from Next.js. When switching *from US to a non-US country*, the `<PayPalMessages />` component is removed and the error `zoid destroyed all components` is thrown.

![error.png](error.png)
