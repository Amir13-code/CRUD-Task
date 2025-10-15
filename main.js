const dataBase = "https://dummyjson.com/users";
let shirketler = [];
let editingId = null;


const tableBody = document.getElementById("tableBody");
const modalWindow = document.getElementById("modal");
const form = document.getElementById("form");
const inputName = document.getElementById("name");
const inputShobe = document.getElementById("dept");
const inputVezife = document.getElementById("title");
const closeBtn = document.getElementById("close");
const addBtn = document.getElementById("addBtn");
const sum = document.getElementById("summary");


loadCompanies();

function loadCompanies() {
  fetch(dataBase)
    .then(res => res.json())
    .then(json => {
      shirketler = json.users.map(u => ({
        id: u.id,
        ad: u.company.name,
        shobe: u.company.department,
        vezife: u.company.title
      }));
      printScreenCompanies();
    });
}


function printScreenCompanies() {
  tableBody.innerHTML = shirketler.map(s => `
    <tr>
      <td class="p-3">${s.id}</td>
      <td class="p-3">${s.ad}</td>
      <td class="p-3">${s.shobe}</td>
      <td class="p-3">${s.vezife}</td>
      <td class="p-3 text-right">
        <button class="text-blue-600" onclick="editCompany(${s.id})">Düzəlt</button> |
        <button class="text-red-600" onclick="deleteCompany(${s.id})">Sil</button>
      </td>
    </tr>`).join("") || 
    `<tr><td colspan="5" class="p-4">Məlumat yoxdur</td></tr>`;

  sum.textContent = `Ümumi şirkət sayi: ${shirketler.length}`;
}


function openModal() {
  modalWindow.classList.remove("hidden");
  modalWindow.classList.add("flex");
}

function closeModal() {
  modalWindow.classList.add("hidden");
  editingId = null;
  form.reset();
}


addBtn.onclick = () => { editingId = null; openModal(); };
closeBtn.onclick = closeModal;
modalWindow.onclick = e => { if (e.target === modalWindow) closeModal(); };

form.onsubmit = e => {
  e.preventDefault();
  const ad = inputName.value.trim();
  const shobe = inputShobe.value.trim();
  const vezife = inputVezife.value.trim();
  if (!ad || !shobe || !vezife) return;

  if (editingId) {
    const index = shirketler.findIndex(s => s.id === editingId);
    shirketler[index] = { id: editingId, ad, shobe, vezife };
  } else {
    const id = Math.max(...shirketler.map(s => s.id)) + 1;
    shirketler.unshift({ id, ad, shobe, vezife });
  }

  closeModal();
  printScreenCompanies();
};


function editCompany(id) {
  const shirket = shirketler.find(s => s.id === id);
  if (!shirket) return;
  editingId = id;
  inputName.value = shirket.ad;
  inputShobe.value = shirket.shobe;
  inputVezife.value = shirket.vezife;
  openModal();
}


function deleteCompany(id) {
  if (confirm("Silmək istədiyinizə əminsiniz?")) {
    shirketler = shirketler.filter(s => s.id !== id);
    printScreenCompanies();
  }
}


