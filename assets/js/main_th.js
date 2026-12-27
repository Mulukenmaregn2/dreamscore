import { initializeApp, deleteApp } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, updateProfile, signOut } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-auth.js";
import { getDatabase, get, ref, update, push, set, increment, serverTimestamp, onValue, off, runTransaction, query, remove, orderByChild, equalTo } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-database.js";
import { gowindow } from "./sidebar_th.js";
import { hmthvar } from "./home_th.js";
import { gsvar } from "./teacher/classview.js";
import { monthlymlvar } from "./teacher/monthlymarklist.js";
/*
import { stao} from './studentallocation.js';
import { rcsvar } from "./classadd.js";
import { ishowu2 } from "./teacheradd.js";
import { thlvar } from "./teacherlist.js";
import { rdpvar } from "./departmentadd.js";
import { thalvar } from "./teacherallocation.js";
import { sureg } from "./subjectadd.js";
*/
// Dashboard homew 30
// Student Registration strgw 50
// student list stliw 200
// student allocation stalw 350
// class registration csrgw 700
// teacher registration thrgw 900
// teacher list thli 1150
// Department registration dprgw 1330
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

export function homew(){
  gowindow('Dashboard');
  document.querySelector(".hk-pg-wrapper").innerHTML = hmthvar;
  feather.replace();
  document.querySelector('.schomeim').style.filter = `
    brightness(40%) 
    grayscale(5%) 
    blur(1px)
  `;
  document.querySelector('.gop').addEventListener('click', async function(){ gop(); });
}
homew();

async function gop(){
  let x = document.querySelector(".hk-pg-wrapper").innerHTML;
  document.querySelector(".hk-pg-wrapper").innerHTML = gsvar;
	gowindow('Class List');
  document.querySelector(".bchome").addEventListener('click', function(){homew();});
  document.querySelector(".monthml").addEventListener('click', function(){monthly();});
  document.querySelector(".semiml").addEventListener('click', function(){homew();});
}


async function monthly(){
  let x = document.querySelector(".hk-pg-wrapper").innerHTML;
  document.querySelector(".hk-pg-wrapper").innerHTML = monthlymlvar;



// here










      let table1 = document.getElementsByTagName("table")[0];
      let thead1 = table1.getElementsByTagName("thead")[0];
      let tbody1 = table1.getElementsByTagName("tbody")[0];
      let tr2 = thead1.getElementsByTagName("tr")[1];
      let tr3 = thead1.getElementsByTagName("tr")[2];
      let tr4 = thead1.getElementsByTagName("tr")[3];
      var a1 = "<td></td>".repeat(29);

      



      tr2.innerHTML = '<th colspan="5">Type of Evaluation and Amount / ምዘና አይነት እና መጠን</th>'.repeat(5);
      tr3.innerHTML = '<th></th>'.repeat(25);
      tr4.innerHTML = '<th>Evaluation(%)</th>'+'<th></th>'.repeat(25);
      let th3 = tr3.getElementsByTagName("th");
      let th4 = tr4.getElementsByTagName("th");
      tbody1.innerHTML += `<tr>${a1}</tr>`.repeat(5);


      Object.keys(th3).forEach(index =>{
        th3[index].style.cssText = "min-width: 120px;";
        if((index-4)%5==0){
          th3[index].innerText = "Monthly Total Result";
        } else{
          th3[index].classList.add('m-0', 'p-0');
          th3[index].contentEditable = "true";
          var a1 = "Click to select";
          if(localStorage.getItem("au2"+index)){
            var a1 = localStorage.getItem("au2"+index);
          }
          th3[index].innerHTML=`<button type="button" class="btn btnev btn-sm btn-outline-primary popover-dismiss p-1 m-1" data-bs-trigger="click"  data-bs-toggle="popover"  data-bs-title="Popover title" data-bs-content="Some content">${a1}</button>`;
        }
      });
      Object.keys(th4).forEach(index =>{
        if((index)%5==0 && !(index==0)){
          th4[index].contentEditable = "false";
          //th4[index].style.outline = '2px solid red';
          //th4[index].style.outlineOffset = '-2px';
        } else if(!(index==0)){
          th4[index].contentEditable = "true";
          // 1. Block non-numeric typing (allows backspace, arrows, etc. automatically)
          th4[index].addEventListener('beforeinput', (e) => {
            if (e.data && !/^\d+$/.test(e.data)) {
              e.preventDefault();
            }
          });
          // 2. Sanitize pasted content so only digits are inserted
          th4[index].addEventListener('paste', (e) => {
            e.preventDefault();
            const text = (e.clipboardData || window.clipboardData).getData('text');
            const digitsOnly = text.replace(/\D/g, '');
            // Insert clean text at the current cursor position 
            const selection = window.getSelection(); 
            if (!selection.rangeCount) return;  
            selection.deleteFromDocument();  
            selection.getRangeAt(0).insertNode(document.createTextNode(digitsOnly));
            selection.collapseToEnd();
          });
        }
      });
      const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
      const popoverList = [...popoverTriggerList].map(popoverTriggerEl => {
        return new bootstrap.Popover(popoverTriggerEl, {
          html: true,
          sanitize: false, // Allows custom buttons, forms, or onclick attributes inside the popover
          content: function () {
            return document.querySelector('.evaluation-options').innerHTML;
          },
          title: 'Choose evaluation'
        });
      });



      let activeTriggerBtn = null;

      // Track which button opened the current popover
      document.addEventListener('show.bs.popover', function (e) {
      // Close any other open popovers first
      popoverTriggerList.forEach((triggerEl) => {
        if (triggerEl !== e.target) {
          const instance = bootstrap.Popover.getInstance(triggerEl);
          if (instance) instance.hide();
        }
      });
      activeTriggerBtn = e.target;
      });

      document.addEventListener('click', function (e) {
        // 1. Check if the user clicked an item INSIDE an open popover
        const openPopover = e.target.closest('.popover');
        if (openPopover && activeTriggerBtn) {
          // Tip: Give your selectable items inside .evaluation-options a class like ".eval-item"
          // Otherwise, clicking empty space or headers in the popover will change the button text!
          const selectedOption = e.target.closest('.eval-item') || e.target;
    
          // Prevent updating if they clicked the popover title or container background
          if (!e.target.classList.contains('popover-header') && !e.target.classList.contains('popover-body') && !(selectedOption.innerText.trim()=="Summative") && !(selectedOption.innerText.trim()=="Formative")) {
            activeTriggerBtn.innerText = selectedOption.innerText.trim();
           
            const cell = activeTriggerBtn.parentNode.closest('th');
            //alert(cell.innerHTML);
  
  activeCell = cell;

  let i = cell.parentElement.rowIndex; // Row number (0-based)
  let j = cell.cellIndex; 
            localStorage.setItem('au'+i+j,selectedOption.innerText.trim());
      
            const instance = bootstrap.Popover.getInstance(activeTriggerBtn);
            if (instance) instance.hide();
          }
          return;
        }


        // 2. If clicked outside both the button and the popover, close all open popovers
        popoverTriggerList.forEach((triggerEl) => {
          const popoverInstance = bootstrap.Popover.getInstance(triggerEl);
          if ( popoverInstance &&
          popoverInstance.tip && // <-- This prevents the null crash!
          !triggerEl.contains(e.target) &&
          !popoverInstance.tip.contains(e.target)) {
            popoverInstance.hide();
          }
        });
      });


      var a3 = thead1.getElementsByTagName("tr")[3].cells;
      for (let i = 1;i<a3.length; i+= (i+1)%5 === 0 ? 2 : 1) {
        if(localStorage.getItem("at3"+i)){
          a3[i].innerText = localStorage.getItem("at3"+i);
          var a2 = i+((5 - i % 5) % 5);
          a3[a2].innerText = [...a3].slice(a2 - 4, a2).reduce((sum, el) => sum + (+el.innerText || 0), 0) + '%';
        }
        a3[i].addEventListener("keyup",function(){ 
          var a2 = i+((5 - i % 5) % 5);
          a3[a2].innerText = [...a3].slice(a2 - 4, a2).reduce((sum, el) => sum + (+el.innerText || 0), 0) + '%';
          localStorage.setItem('at3'+i,a3[i].innerText);
          //alert(localStorage.getItem("at3"+i));
          if(!a3[i].innerText.trim()){
            a3[i].style.outline = '2px solid red';
            a3[i].style.outlineOffset = '-2px';
          } else {
            a3[i].style.outline = '';
            a3[i].style.outlineOffset = '';
          }
          var a4 = tbody1.getElementsByTagName("tr");
          Object.keys(a4).forEach(index =>{
            if(a3[i].innerText.trim()&&(parseFloat(a4[index].cells[i+2].innerText)||0)>(parseFloat(a3[i].innerText)||0)){
              a4[index].cells[i+2].style.outline = '2px solid red';
              a4[index].cells[i+2].style.outlineOffset = '-2px';
            } else {
              a4[index].cells[i+2].style.outline = '';
              a4[index].cells[i+2].style.outlineOffset = '';
            }
          });
        });
      }


      let trs = tbody1.getElementsByTagName("tr");
      Object.keys(trs).forEach(index =>{
        trs[index].cells[0].innerText = parseFloat(index)+1;
        for(let i=3;i<29;i+= (i - 1) % 5 === 0 ? 2 : 1){
          var a3 = trs[index].cells;
          a3[i].contentEditable = "true";
          if(localStorage.getItem('as'+index+i)){
            var a2 = i+((7 - i % 5) % 5);
            var a4 = thead1.getElementsByTagName("tr")[3].cells[i-2];
            a3[i].innerText = localStorage.getItem('as'+index+i);
            gofill(a2,a3,a4,i,index);
          }
          a3[i].addEventListener("keyup",function(){
            var a2 = i+((7 - i % 5) % 5);
            var a4 = thead1.getElementsByTagName("tr")[3].cells[i-2];
            gofill(a2,a3,a4,i,index);
            //here
            localStorage.setItem('as'+index+i,a3[i].innerText);
          });
        }
      });








      function gofill(a2,a3,a4,i,index){
            if(a4.innerText==""){
              a4.style.outline = '2px solid red';
              a4.style.outlineOffset = '-2px';
            } else {
              a3[i].style.outline = '';
              a3[i].style.outlineOffset = '';
            }
            if(a4.innerText!==""&&(parseFloat(a4.innerText)||0)<(parseFloat(a3[i].innerText)||0)){
              a3[i].style.outline = '2px solid red';
              a3[i].style.outlineOffset = '-2px';
            } else {
              a3[i].style.outline = '';
              a3[i].style.outlineOffset = '';
            }
            a3[a2].innerText = [...a3].slice(a2 - 4, a2).reduce((sum, el) => sum + (+el.innerText || 0), 0) + '%';
      }




      
      
          
      /*document.querySelectorAll('.evval').forEach((element,index) =>{
      element.addEventListener("click", function(){
      alert(element.innerText);
       });
       });*/














// here 






  
  const tableHeader = document.querySelector('#example thead');
  tableHeader.querySelectorAll('select').forEach(function(select) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-sm btn-outline-primary evaluation-popover';
    button.setAttribute('aria-label', 'Choose evaluation');
    button.textContent = select.selectedOptions[0]?.textContent.trim() || 'Choose...';
    select.replaceWith(button);
  });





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

    // 1. Mobile-only header card shown ON TOP only on extra-small screens (< 576px)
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

    // 2. Main top bar (Back + Desktop Header on left, Search on right)
    const customTopBar = document.createElement('div');
    customTopBar.style.cssText = 'display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: space-between !important; gap: 16px; width: 100%; margin-bottom: 12px;';

    const headerWrapper = document.createElement('div');
    headerWrapper.style.cssText = 'flex: 1 1 auto; min-width: 0;';
    headerWrapper.innerHTML = `
      <div class="d-flex align-items-stretch">
        <!-- Back button stays in its exact current position on all screen sizes -->
        <div class="bchome bg-primary text-white p-2 card mb-0 me-2 text-center d-flex flex-column justify-content-center" style="min-width: 65px; cursor: pointer;">
          <span>Back</span>
          <i class="zmdi zmdi-arrow-left mt-1"></i>
        </div>
        <!-- Inline dark header shown only on >= 576px (sm and up) -->
        <div class="card w-100 text-bg-dark overflow-hidden mb-0 d-none d-sm-block">
          <div class="card-body py-2 px-3">
            <p class="text-white h4 mb-1">Monthly Marklist</p>
            <p class="text-white-50 h6 mb-0">Grade 9 Section: class A</p>
          </div>
        </div>
      </div>
    `;

    // 3. Style and attach Search box on the right
    searchBox.style.cssText = 'flex: 0 0 auto !important; margin: 0 !important; display: flex; align-items: center; gap: 8px;';
    const searchInput = searchBox.querySelector('input');
    if (searchInput) {
      searchInput.classList.add('form-control', 'form-control-sm');
      searchInput.style.width = '180px';
    }

    // 4. Assemble and insert at the top of the wrapper
    customTopBar.appendChild(headerWrapper);
    customTopBar.appendChild(searchBox);
    wrapper.prepend(customTopBar);
    wrapper.prepend(mobileHeader); // Places the mobile card right above customTopBar

    // 5. Remove empty DataTables top row
    wrapper.querySelectorAll('.dt-layout-row, .row').forEach(row => {
      if (!row.textContent.trim() && !row.querySelector('table, input')) {
        row.remove();
      }
    });

    // 6. Back button click listener
    headerWrapper.querySelector('.bchome').addEventListener('click', function () {
      gop();
    });
  },



});

  //document.querySelector(".bchome").addEventListener('click', function(){gop();});

  const optionsTemplate = tableHeader.querySelector('.evaluation-options');
  document.querySelectorAll('#example .evaluation-popover').forEach(function(button) {
    const popover = bootstrap.Popover.getOrCreateInstance(button, {
      container: 'body',
      content: optionsTemplate.innerHTML,
      html: true,
      sanitize: false,
      title: 'Choose evaluation'
    });



    button.addEventListener('shown.bs.popover', function() {
      const popoverElement = document.getElementById(button.getAttribute('aria-describedby'));
      popoverElement.addEventListener('click', function(event) {
        const option = event.target.closest('[data-value]');
        if (!option || !popoverElement.contains(option)) return;

        button.textContent = option.textContent.trim();
        button.dataset.value = option.dataset.value;
        popover.hide();
      });
    });
  });

  tableHeader.addEventListener('mousedown', function(event) {
    const editableElement = event.target.closest('[contenteditable="true"]');
    if (editableElement) {
      event.stopImmediatePropagation();
      editableElement.focus();
    }
  }, true);
  tableHeader.addEventListener('click', function(event) {
    if (event.target.closest('[contenteditable="true"]')) {
      event.stopImmediatePropagation();
    }
  }, true);
  tableHeader.addEventListener('keydown', function(event) {
    if (event.target.closest('[contenteditable="true"]')) {
      event.stopImmediatePropagation();
    }
  }, true);

  $('#example thead').on('blur', '[contenteditable="true"]', function() {
    var newHeaderValue = $(this).text();
    console.log("New header title:", newHeaderValue);
    
    // Note: If you need DataTables to register this change for exports (like Excel/PDF buttons), 
    // you may need to update the column title in the DataTables API instance as well.
  });
}
