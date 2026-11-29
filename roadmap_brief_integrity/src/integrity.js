/** Hash exact UTF-8 export bytes, without implying authenticity. */
export async function fingerprintBrief(exported) {
  if (typeof exported?.content !== 'string') throw new Error('Markdown content required');
  const bytes = new TextEncoder().encode(exported.content);
  if (bytes.length > 2_000_000) throw new Error('Brief exceeds 2 MB');
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return {algorithm:'SHA-256',encoding:'UTF-8',bytes:bytes.length,
    digest:[...new Uint8Array(digest)].map(value=>value.toString(16).padStart(2,'0')).join(''),
    warning:'Content checksum only, not a signature, approval or proof of origin.'};
}

export async function verifyBrief(exported, expectedDigest) {
  if (typeof expectedDigest !== 'string' || !/^[a-f0-9]{64}$/.test(expectedDigest)) throw new Error('Expected lowercase SHA-256 digest required');
  const actual = await fingerprintBrief(exported);
  return {...actual,matches:actual.digest===expectedDigest};
}
