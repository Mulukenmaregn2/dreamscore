import { initializeApp, deleteApp } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, updateProfile, signOut } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-auth.js";
import { getDatabase, get, ref, update, push, set, increment, serverTimestamp, onValue, off, runTransaction, query, remove, orderByChild, equalTo } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-database.js";
import { gowindow } from "./sidebar_th.js";
import { hmthvar } from "./home_th.js";
import { gsvar } from "./teacher/classview.js";
import { monthlymlvar } from "./teacher/monthlymarklist.js";

const firebaseConfig = {
  apiKey: "AIzaSyBGgqs0gUZc41EDtUjbx-MtHb7S16jbgKE",
  authDomain: "ethiodreamschools.firebaseapp.com",
  databaseURL: "https://ethiodreamschools-default-rtdb.firebaseio.com",
  projectId: "ethiodreamschools",
  storageBucket: "ethiodreamschools.firebasestorage.app",
  appId: "1:1018489040441:web:b48f2204018bb949d127e8",
  measurementId: "G-Q188QB6KZX"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

const formative = [
  "Classwork",
  "Homework",
  "Assignment",
  "Group Work",
  "Quiz",
  "Interview",
  "Open test",
  "Exercise Book",
  "Observation",
  "Oral Questioning",
  "Reading and Writing",
  "Writing",
  "Reading",
  "Listening",
  "Drawing",
  "Dramatic Reading",
  "Role Play",
  "Flow Chart",
  "Graphic (Table illustration)",
  "Poem",
  "Concept map",
  "Other"
];

const summative = [
  "Final Exam",
  "Model Exam 1",
  "Model Exam 2",
  "Mid Exam 1",
  "Mid Exam 2",
  "Mid Exam 3",
  "School level Assesment",
  "Woreda level Assesment",
  "Zone level Assesment",
  "Region level Assesment",
  "Federal level Assesment",
  "Lab test",
  "Virtual Exam",
  "Project work",
  "Oral Presentation",
  "Dance / Movement",
  "Gymnastics (Athletic Competition)",
  "Musical recital",
  "Portfolio",
  "Field work"
];

export function homew() {
  gowindow('Dashboard');
  document.querySelector(".hk-pg-wrapper").innerHTML = hmthvar;
  if (window.feather) feather.replace();

  const img = document.querySelector('.schomeim');
  if (img) {
    img.style.filter = `
      brightness(40%) 
      grayscale(5%) 
      blur(1px)
    `;
  }

  document.querySelector('.gop')?.addEventListener('click', async function () {
    gop();
  });
}

homew();

async function gop() {
  document.querySelector(".hk-pg-wrapper").innerHTML = gsvar;
  gowindow('Class List');

  document.querySelector(".bchome")?.addEventListener('click', function () {
    homew();
  });
  document.querySelector(".monthml")?.addEventListener('click', function () {
    monthly();
  });
  document.querySelector(".semiml")?.addEventListener('click', function () {
    homew();
  });
}

async function monthly() {
  document.querySelector(".hk-pg-wrapper").innerHTML = monthlymlvar;

  const table1 = document.getElementsByTagName("table")[0];
  const thead1 = table1.getElementsByTagName("thead")[0];
  const tbody1 = table1.getElementsByTagName("tbody")[0];
  const tr2 = thead1.getElementsByTagName("tr")[1];
  const tr3 = thead1.getElementsByTagName("tr")[2];
  const tr4 = thead1.getElementsByTagName("tr")[3];
  const emptyRowCells = "<td></td>".repeat(29);

  tr2.innerHTML = '<th colspan="5">Type of Evaluation and Amount / ምዘና አይነት እና መጠን</th>'.repeat(5);
  tr3.innerHTML = '<th></th>'.repeat(25);
  tr4.innerHTML = '<th>Evaluation(%)</th>' + '<th></th>'.repeat(25);

  const th3 = tr3.getElementsByTagName("th");
  const th4 = tr4.getElementsByTagName("th");
  tbody1.innerHTML += `<tr>${emptyRowCells}</tr>`.repeat(5);

  const templateEl = document.querySelector('template.evaluation-options');
  if (templateEl) {
    const createButtons = (list) =>
      list
        .map((item, i) => `<button type="button" class="btn evval btn-sm btn-light text-start" data-value="${i + 1}">${item}</button>`)
        .join('');

    const formativeList = templateEl.content.querySelector('#formative-pane .evaluation-option-list');
    const summativeList = templateEl.content.querySelector('#summative-pane .evaluation-option-list');
    if (formativeList) formativeList.innerHTML = createButtons(formative);
    if (summativeList) summativeList.innerHTML = createButtons(summative);
  }

  Object.keys(th3).forEach(index => {
    th3[index].style.cssText = "min-width: 120px;";
    if ((index - 4) % 5 == 0) {
      th3[index].innerText = "Monthly Total Result";
    } else {
      th3[index].classList.add('m-0', 'p-0');
      const savedText = localStorage.getItem("au2" + index) || "Click to select";
      th3[index].innerHTML = `
        <button type="button" class="btn btnev btn-sm btn-outline-primary p-1 m-1" data-col-index="${index}">
          ${savedText}
        </button>`;
    }
  });

  // Protect Row 4 contentEditable cells from DataTables sorting clicks stealing focus
  tr4.addEventListener('mousedown', (e) => {
    const cell = e.target.closest('th[contenteditable="true"]');
    if (cell) {
      e.stopPropagation();
    }
  });

  tr4.addEventListener('click', (e) => {
    const cell = e.target.closest('th[contenteditable="true"]');
    if (cell) {
      e.stopPropagation();
      cell.focus();
    }
  });

  Object.keys(th4).forEach(index => {
    const idx = Number(index);
    if (idx % 5 === 0 && idx !== 0) {
      th4[idx].contentEditable = "false";
    } else if (idx !== 0) {
      th4[idx].contentEditable = "true";
      th4[idx].style.cursor = "text";

      th4[idx].addEventListener('beforeinput', (e) => {
        if (e.data) {
          const current = th4[idx].innerText;
          if (!/^[0-9.]+$/.test(e.data) || (e.data === '.' && current.includes('.'))) {
            e.preventDefault();
          }
        }
      });

      th4[idx].addEventListener('paste', (e) => {
        e.preventDefault();
        const text = (e.clipboardData || window.clipboardData).getData('text');
        const cleanNumber = text.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
        document.execCommand('insertText', false, cleanNumber);
      });

      th4[idx].addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          th4[idx].blur();
        }
      });
    }
  });

  let activeTriggerBtn = null;

  document.querySelectorAll('#example .btnev').forEach(btn => {
    bootstrap.Popover.getOrCreateInstance(btn, {
      container: 'body',
      html: true,
      sanitize: false,
      trigger: 'manual',
      title: 'Choose evaluation',
      content: () => templateEl ? templateEl.innerHTML : '<div class="p-2 text-danger">Template not found</div>'
    });
  });

  if (window._popoverClickHandler) {
    document.removeEventListener('click', window._popoverClickHandler);
  }

  window._popoverClickHandler = (e) => {
    const optionBtn = e.target.closest('.popover .evval');
    if (optionBtn && activeTriggerBtn) {
      const chosenText = optionBtn.innerText.trim();
      activeTriggerBtn.innerText = chosenText;

      const colIdx = activeTriggerBtn.dataset.colIndex;
      localStorage.setItem("au2" + colIdx, chosenText);

      bootstrap.Popover.getInstance(activeTriggerBtn)?.hide();
      activeTriggerBtn = null;
      return;
    }

    if (e.target.closest('.popover')) {
      return;
    }

    const triggerBtn = e.target.closest('#example .btnev');
    if (triggerBtn) {
      if (activeTriggerBtn === triggerBtn) {
        bootstrap.Popover.getInstance(triggerBtn)?.hide();
        activeTriggerBtn = null;
        return;
      }
      if (activeTriggerBtn) {
        bootstrap.Popover.getInstance(activeTriggerBtn)?.hide();
      }
      bootstrap.Popover.getOrCreateInstance(triggerBtn).show();
      activeTriggerBtn = triggerBtn;
      return;
    }

    if (activeTriggerBtn) {
      bootstrap.Popover.getInstance(activeTriggerBtn)?.hide();
      activeTriggerBtn = null;
    }
  };

  document.addEventListener('click', window._popoverClickHandler);

  const a3 = thead1.getElementsByTagName("tr")[3].cells;
  for (let i = 1; i < a3.length; i += (i + 1) % 5 === 0 ? 2 : 1) {
    if (localStorage.getItem("at3" + i)) {
      a3[i].innerText = localStorage.getItem("at3" + i);
      const a2 = i + ((5 - i % 5) % 5);
      a3[a2].innerText = [...a3].slice(a2 - 4, a2).reduce((sum, el) => sum + (+el.innerText || 0), 0) + '%';
    }
    a3[i].addEventListener("keyup", function () {
      const a2 = i + ((5 - i % 5) % 5);
      a3[a2].innerText = [...a3].slice(a2 - 4, a2).reduce((sum, el) => sum + (+el.innerText || 0), 0) + '%';
      localStorage.setItem('at3' + i, a3[i].innerText);

      if (!a3[i].innerText.trim()) {
        a3[i].style.outline = '2px solid red';
        a3[i].style.outlineOffset = '-2px';
      } else {
        a3[i].style.outline = '';
        a3[i].style.outlineOffset = '';
      }

      const a4 = tbody1.getElementsByTagName("tr");
      Object.keys(a4).forEach(index => {
        if (a3[i].innerText.trim() && (parseFloat(a4[index].cells[i + 2].innerText) || 0) > (parseFloat(a3[i].innerText) || 0)) {
          a4[index].cells[i + 2].style.outline = '2px solid red';
          a4[index].cells[i + 2].style.outlineOffset = '-2px';
        } else {
          a4[index].cells[i + 2].style.outline = '';
          a4[index].cells[i + 2].style.outlineOffset = '';
        }
      });
    });
  }

  const trs = tbody1.getElementsByTagName("tr");
  Object.keys(trs).forEach(index => {
    trs[index].cells[0].innerText = parseFloat(index) + 1;
    for (let i = 3; i < 29; i += (i - 1) % 5 === 0 ? 2 : 1) {
      const rowCells = trs[index].cells;
      rowCells[i].contentEditable = "true";
      if (localStorage.getItem('as' + index + i)) {
        const a2 = i + ((7 - i % 5) % 5);
        const a4 = thead1.getElementsByTagName("tr")[3].cells[i - 2];
        rowCells[i].innerText = localStorage.getItem('as' + index + i);
        gofill(a2, rowCells, a4, i);
      }
      rowCells[i].addEventListener("keyup", function () {
        const a2 = i + ((7 - i % 5) % 5);
        const a4 = thead1.getElementsByTagName("tr")[3].cells[i - 2];
        gofill(a2, rowCells, a4, i);
        localStorage.setItem('as' + index + i, rowCells[i].innerText);
      });
    }
  });

  function gofill(a2, rowCells, a4, i) {
    if (a4.innerText === "") {
      a4.style.outline = '2px solid red';
      a4.style.outlineOffset = '-2px';
    } else {
      rowCells[i].style.outline = '';
      rowCells[i].style.outlineOffset = '';
    }
    if (a4.innerText !== "" && (parseFloat(a4.innerText) || 0) < (parseFloat(rowCells[i].innerText) || 0)) {
      rowCells[i].style.outline = '2px solid red';
      rowCells[i].style.outlineOffset = '-2px';
    } else {
      rowCells[i].style.outline = '';
      rowCells[i].style.outlineOffset = '';
    }
    rowCells[a2].innerText = [...rowCells].slice(a2 - 4, a2).reduce((sum, el) => sum + (+el.innerText || 0), 0) + '%';
  }

  new DataTable('#example', {
    info: false,
    paging: false,
    ordering: true,
    order: [],
    columnDefs: [
      { orderable: true, className: 'reorder', targets: [0, 1] },
      { orderable: false, targets: '_all' }
    ],
    initComplete: function () {
      const wrapper = this.api().table().container();
      const searchBox = wrapper.querySelector('.dt-search, .dataTables_filter');
      if (!searchBox) return;

      const mobileHeader = document.createElement('div');
      mobileHeader.className = 'd-block d-sm-none mb-2';
      mobileHeader.innerHTML = `
        <div class="card w-100 text-bg-dark overflow-hidden mb-0">
          <div class="card-body py-2 px-3">
            <p class="text-white h4 mb-1">Monthly Marklist</p>
            <p class="text-white-50 h6 mb-0">Grade 9 Section: class A</p>
          </div>
        </div>
      `;

      const customTopBar = document.createElement('div');
      customTopBar.style.cssText = 'display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: space-between !important; gap: 16px; width: 100%; margin-bottom: 12px;';

      const headerWrapper = document.createElement('div');
      headerWrapper.style.cssText = 'flex: 1 1 auto; min-width: 0;';
      headerWrapper.innerHTML = `
        <div class="d-flex align-items-stretch">
          <div class="bchome bg-primary text-white p-2 card mb-0 me-2 text-center d-flex flex-column justify-content-center" style="min-width: 65px; cursor: pointer;">
            <span>Back</span>
            <i class="zmdi zmdi-arrow-left mt-1"></i>
          </div>
          <div class="card w-100 text-bg-dark overflow-hidden mb-0 d-none d-sm-block">
            <div class="card-body py-2 px-3">
              <p class="text-white h4 mb-1">Monthly Marklist</p>
              <p class="text-white-50 h6 mb-0">Grade 9 Section: class A</p>
            </div>
          </div>
        </div>
      `;

      searchBox.style.cssText = 'flex: 0 0 auto !important; margin: 0 !important; display: flex; align-items: center; gap: 8px;';
      const searchInput = searchBox.querySelector('input');
      if (searchInput) {
        searchInput.classList.add('form-control', 'form-control-sm');
        searchInput.style.width = '180px';
      }

      customTopBar.appendChild(headerWrapper);
      customTopBar.appendChild(searchBox);
      wrapper.prepend(customTopBar);
      wrapper.prepend(mobileHeader);

      wrapper.querySelectorAll('.dt-layout-row, .row').forEach(row => {
        if (!row.textContent.trim() && !row.querySelector('table, input')) {
          row.remove();
        }
      });

      headerWrapper.querySelector('.bchome').addEventListener('click', () => gop());
    }
  });
}
