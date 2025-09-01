import {PAYPAL_CLIENT_CONFIG} from "@/app/_components/PayPalContainer";

export function CountrySelect({ onChange }: { onChange: (value: keyof typeof PAYPAL_CLIENT_CONFIG) => void }) {
  return (
    <select onChange={(e) => onChange(e.target.value as keyof typeof PAYPAL_CLIENT_CONFIG)}>
      <option value="" hidden />
      {Object.keys(PAYPAL_CLIENT_CONFIG).map(key => {
        return (
          <option key={key} value={key}>{key}</option>
        )
      })}
    </select>
  )
}
