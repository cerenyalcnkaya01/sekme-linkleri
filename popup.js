// Açık sekmelerin linklerini toplayıp metne çevirir.
async function linkleriTopla() {
  const kapsam = document.querySelector('input[name="kapsam"]:checked').value;
  const baslikEkle = document.getElementById('baslik').checked;

  const sorgu = kapsam === 'pencere' ? { currentWindow: true } : {};
  const sekmeler = await chrome.tabs.query(sorgu);

  const satirlar = sekmeler
    .filter(s => s.url)
    .map(s => (baslikEkle ? `${s.title}\n${s.url}\n` : s.url));

  return { metin: satirlar.join('\n') + '\n', adet: satirlar.length };
}

function durum(yazi) {
  document.getElementById('durum').textContent = yazi;
}

function zamanDamgasi() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}`;
}

document.getElementById('indir').addEventListener('click', async () => {
  const { metin, adet } = await linkleriTopla();
  const url = 'data:text/plain;charset=utf-8,' + encodeURIComponent(metin);
  await chrome.downloads.download({
    url,
    filename: `sekmeler_${zamanDamgasi()}.txt`,
    saveAs: false
  });
  durum(`${adet} link indirildi.`);
});

document.getElementById('kopyala').addEventListener('click', async () => {
  const { metin, adet } = await linkleriTopla();
  await navigator.clipboard.writeText(metin);
  durum(`${adet} link kopyalandı.`);
});
