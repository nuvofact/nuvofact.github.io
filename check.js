// Compares a file with files.json. Nothing is uploaded.
const base = new URL('.', document.currentScript.src);
const list = fetch(new URL('files.json', base), { cache: 'no-store' }).then(answer => { if (!answer.ok) throw new Error(answer.status); return answer.json(); }).then(json => json.files);
const result = document.getElementById('result');
list.then(files => { document.getElementById('none').hidden = files.length > 0; }, () => {});

document.getElementById('file').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  result.hidden = false;
  result.textContent = result.dataset.wait;
  let text;
  try {
    const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
    const sum = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    const match = (await list).find(known => known.sha256 === sum);
    text = match ? result.dataset.yes + match.name : result.dataset.no;
  } catch { text = result.dataset.err; }
  if (file === event.target.files[0]) result.textContent = text;
});
