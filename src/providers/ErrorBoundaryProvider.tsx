import { Component } from 'react'


export default class ErrorBoundary extends Component<{ children: React.ReactNode }> {
    state = { hasError: false }

    static getDerivedStateFromError() {
        return { hasError: true }
    }

    render() {
        if (this.state.hasError) {
            return <div className="p-6 text-red-600">Something went wrong.</div>
        }
        return this.props.children
    }
}