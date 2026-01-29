export default function Toast() {
  // Toast is controlled via DOM manipulation for simplicity
  // Components can use document.getElementById('toast') to show messages
  return (
    <div id="toast" className="toast" role="status" aria-live="polite" aria-atomic="true"></div>
  )
}

