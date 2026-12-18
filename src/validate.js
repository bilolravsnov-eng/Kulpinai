export function valid(data) {
  return (
    data.name.trim().length >= 2 &&
    /^\+?[\d ()-]+$/.test(data.phone) &&
    /^\d{9,15}$/.test(data.phone.replace(/\D/g, '')) &&
    (data.message ?? data.address).trim().length >= 4
  )
}
