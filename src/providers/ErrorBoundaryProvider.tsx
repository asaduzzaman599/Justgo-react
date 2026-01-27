import { Component } from 'react'
import { ExclamationCircleIcon } from '@heroicons/react/20/solid'

interface ErrorBoundaryProps {
  children: React.ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export default class ErrorBoundary extends Component<
ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 text-center">
          <ExclamationCircleIcon className="text-red-500 w-16 h-16 mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Oops! Something went wrong.
          </h1>
          <p className="text-gray-600 mb-6">
            An unexpected error occurred. Please try again or return to the main page.
          </p>
          <div className="flex gap-4">
            <button
              className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              onClick={() => window.location.href = '/products'}
            >
              Go to Products
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
