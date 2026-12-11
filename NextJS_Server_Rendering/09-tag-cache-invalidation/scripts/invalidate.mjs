const secret = process.env.INVALIDATION_SECRET;
if (!secret) throw new Error('Set INVALIDATION_SECRET in this terminal');
const response = await fetch('http://127.0.0.1:5309/api/invalidate', {
  method: 'POST', headers: { Authorization: `Bearer ${secret}` },
});
console.log(response.status, await response.text());
if (!response.ok) process.exitCode = 1;
