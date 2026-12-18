export { Toaster } from './offlineToast.jsx'
function show(message) {
  window.dispatchEvent(new CustomEvent('notice', { detail: message }))
}
export default { success: show, error: show }
