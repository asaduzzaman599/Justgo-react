import { createContext, useContext } from "react"



export type Currency = 'USD' | 'GBP' | 'EUR'

type CurrencyConfig = {
  code: Currency
  symbol: string
  locale: string
}

export const CURRENCY_MAP: Record<Currency, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', locale: 'en-US' },
  GBP: { code: 'GBP', symbol: '£', locale: 'en-GB' },
  EUR: { code: 'EUR', symbol: '€', locale: 'de-DE' },
}

export type CurrencyContextType = {
  currency: Currency
  config: CurrencyConfig
  setCurrency: (c: Currency) => void
  formatPrice: (value: number) => string
}
export const CurrencyContext = createContext<{
currency: Currency
setCurrency: (c: Currency) => void
} | null>(null)


export function useCurrency() {
const ctx = useContext(CurrencyContext)
if (!ctx) throw new Error('CurrencyContext missing')
return ctx
}

export function formatCurrency(
  value?: number
) {
  if(!value) return value
  const currency = localStorage.getItem('currency') as Currency
  if(!currency) return `${value}`
  const config = CURRENCY_MAP[currency]

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.code,
    currencyDisplay: 'symbol',
  }).format(value)
}