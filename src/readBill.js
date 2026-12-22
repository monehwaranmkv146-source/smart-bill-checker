import { item } from './samples.js';

// Makes the photo smaller before upload.
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = img.naturalWidth * k;
    c.height = img.naturalHeight * k;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85).split(',')[1];
  } catch {
    throw new Error('This photo could not be opened. Try a JPG or PNG.');
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function readBill(file) {
  const image = await shrink(file);
  let r, data;
  try {
    r = await fetch('/api/read-bill', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image }) });
    data = await r.json();
  } catch {
    throw new Error('Could not reach the server. Check your internet, or type the bill in.');
  }
  if (!r.ok) throw new Error(data.error || 'The bill could not be read.');
  return { ...data.bill, items: data.bill.items.map(i => ({ ...item(), ...i })) };
}
