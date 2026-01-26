import {  useEffect, useState } from 'react'
import { CURRENCY_MAP, CurrencyContext, type Currency } from '../hooks/settings'




export function CurrencyProvider({ children }: { children: React.ReactNode }) {

  const [currency, setCurrencyState] = useState<Currency>(() => {
    return (localStorage.getItem('currency') as Currency) || 'USD'
  })

  useEffect(() => {
    localStorage.setItem('currency', currency)
  }, [currency])

  const config = CURRENCY_MAP[currency]

  const formatPrice = (value: number) =>
    new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.code,
    }).format(value)

  const setCurrency = (c: Currency) => {
    setCurrencyState(c)
  }

const value = {
    currency,
    config,
    setCurrency,
    formatPrice,
  }

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  )
}