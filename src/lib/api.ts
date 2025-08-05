export async function getResources() {
  const res = await fetch('/api/resources')
  return res.json()
}
