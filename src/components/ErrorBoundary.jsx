import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI.
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        // You can also log the error to an error reporting service
        this.setState({
            error: error,
            errorInfo: errorInfo
        });
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            // You can render any custom fallback UI
            return (
                <div style={{ padding: '4rem', color: '#B91C1C', fontFamily: 'system-ui, sans-serif', backgroundColor: '#FEF2F2', minHeight: '100vh' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Something went wrong.</h1>
                    <p style={{ marginBottom: '2rem', color: '#7F1D1D' }}>The application crashed during startup. Here is the error:</p>
                    <div style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', overflowX: 'auto' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{this.state.error && this.state.error.toString()}</h2>
                        <details style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '0.875rem', color: '#4B5563' }}>
                            <summary style={{ cursor: 'pointer', marginBottom: '0.5rem', color: '#1F2937' }}>Stack Trace</summary>
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </details>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
