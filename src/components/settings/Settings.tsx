import { useCurrency, type Currency } from "../../hooks/settings";


const options: { code: Currency; label: string }[] = [
  { code: 'USD', label: 'US Dollar ($)' },
  { code: 'GBP', label: 'British Pound (£)' },
  { code: 'EUR', label: 'Euro (€)' },
]

export default function SettingsPage() {
  const { currency, setCurrency } = useCurrency()

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-2">Settings</h1>
      <p className="text-gray-500 mb-6">
        Choose how prices are displayed across the application.
      </p>

      <div className="space-y-4">
        {options.map((opt) => (
          <label
            key={opt.code}
            className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition
              ${
                currency === opt.code
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }
            `}
          >
            <div>
              <p className="font-medium">{opt.label}</p>
              <p className="text-sm text-gray-500">{opt.code}</p>
            </div>

            <input
              type="radio"
              checked={currency === opt.code}
              onChange={() => setCurrency(opt.code)}
              className="h-4 w-4"
            />
          </label>
        ))}
      </div>
    </div>
  )
}
