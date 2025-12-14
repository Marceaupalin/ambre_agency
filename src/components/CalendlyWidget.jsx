import { useEffect } from 'react'

const CalendlyWidget = ({ url }) => {
    useEffect(() => {
        const head = document.querySelector("head")
        const script = document.createElement("script")
        script.setAttribute("src", "https://assets.calendly.com/assets/external/widget.js")
        script.setAttribute("async", "true")
        head.appendChild(script)

        return () => {
            // Optional: remove script if needed, but usually fine to leave cached
            // head.removeChild(script) 
        }
    }, [])

    return (
        <div
            className="calendly-inline-widget"
            data-url={url}
            style={{ minWidth: '320px', height: '700px' }}
        />
    )
}

export default CalendlyWidget
