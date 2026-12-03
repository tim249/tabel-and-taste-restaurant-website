// Shared state and small utilities used by the classic browser scripts.
const $ = (id) => document.getElementById(id);

function E(value) {
  return String(value == null ? '' : value).replace(/[&<>"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  }[character]));
}

let data;
let S;
let cur = 0;
let menuChangedByVisitor = false;
let admin = false;
let ed = null;
let img = '';
let ctx = null;
let cart = {};
let mode = 'online';
let saveTimer;
let toastTimer;

function toast(message) {
  const toastBox = $('toast');
  toastBox.textContent = message;
  toastBox.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastBox.classList.remove('on'), 1600);
}

function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      await store.save(data);
      toast('Saved');
    } catch (error) {
      toast('Could not save changes');
    }
  }, 250);
}

async function busy(action) {
  document.body.style.cursor = 'progress';
  try {
    await action();
  } catch (error) {
    alert('Upload failed: ' + (error.message || error));
  }
  document.body.style.cursor = '';
}

function num(price) {
  const digits = String(price || '').replace(/[^\d.]/g, '');
  return digits ? parseFloat(digits) : null;
}

function photoStyle(url) {
  if (!url) return '';
  const safeUrl = E(url).replace(/'/g, '%27');
  return `background-image:url('${safeUrl}');background-position:center;background-repeat:no-repeat;background-size:contain`;
}
