import { initializeApp, deleteApp } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, updateProfile, signOut } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-auth.js";
import { getDatabase, get, ref, update, push, set, increment, serverTimestamp, onValue, off, runTransaction, query, remove, orderByChild, equalTo } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-database.js";
import { stao} from './studentallocation.js';
import { gowindow } from "./sidebar.js";
import { rcsvar } from "./classadd.js";
import { ishowu2 } from "./teacheradd.js";
import { thlvar } from "./teacherlist.js";
import { rdpvar } from "./departmentadd.js";
import { hmvar } from "./home.js";
import { sureg } from "./subjectadd.js";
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
let stamtc = "";
let thamtc = "";
export function homew(){
  gowindow('Dashboard');
  document.querySelector(".hk-pg-wrapper").innerHTML = hmvar;
  feather.replace();
  document.querySelector('.schomeim').style.filter = `
    brightness(40%) 
    grayscale(5%) 
    blur(1px)
  `;
  document.querySelector('.rstnow').addEventListener('click', async function(e){ stadw(); });
  document.querySelector('.lstnow').addEventListener('click', async function(e){ stliw(); });
  document.querySelector('.castnow').addEventListener('click', async function(e){ stalw();});
  document.querySelector('.rcsnow').addEventListener('click', async function(e){ csrgw(); });
  document.querySelector('.rthnow').addEventListener('click', async function(e){ thrgw(); });
  document.querySelector('.lthnow').addEventListener('click', async function(e){ thliw(); });
  document.querySelector('.althnow').addEventListener('click', async function(e){ thalw(); });
  document.querySelector('.rdpnow').addEventListener('click', async function(e){ dprgw(); });
  document.querySelector('.surnow').addEventListener('click', async function(e){ subreg(); });

  const counterRefh = ref(db, `counters/students/total`);
  if(stamtc == ""){
    get(counterRefh).then((snapshot) => {
      if (snapshot.exists()) {
        document.querySelector(".stcam").innerText = snapshot.val();
        stamtc = snapshot.val();
        if(snapshot.val()=="1"){document.querySelector(".stcamtex").innerText = "Student";}
      } else {
        document.querySelector(".stcam").innerText = 'em';
      }
    }).catch((err) => {});
  } else {
    document.querySelector(".stcam").innerText = stamtc;
    if(stamtc=="1"){document.querySelector(".stcamtex").innerText = "Student";}
  }

  
  const counterRefth = ref(db, `counters/teachers/total`);
  if(thamtc == ""){
    get(counterRefth).then((snapshot) => {
      if (snapshot.exists()) {
        document.querySelector(".thcam").innerText = snapshot.val();
        thamtc = snapshot.val();
        if(snapshot.val()=="1"){document.querySelector(".thcamtex").innerText = "Teacher";}
      } else {
        document.querySelector(".thcam").innerText = 'em';
      }
    }).catch((err) => {});
  } else {
    document.querySelector(".stcam").innerText = thamtc;
    if(thamtc=="1"){document.querySelector(".thcamtex").innerText = "Teacher";}
  }
  /*getStudentBySid("2018", "hzst20183").then((snapshot) => {
  if (snapshot.exists()) {
    const studentData = snapshot.val();
    
    // studentData is an object. To see it as text, turn it into a string:
    document.querySelector('.homewsinfos').innerText = JSON.stringify(studentData, null, 2);
  } else {
    document.querySelector('.homewsinfos').innerText = "Student not found";
  }
}).catch((error) => {
  document.querySelector('.homewsinfos').innerText = "Error: " + error.message;
});*/
}
function getStudentBySid(targetYear, studentSid) {
  const db = getDatabase();
  
  // The targetYear variable can be "2018", "2025", etc.
  const studentQuery = query(
    ref(db, `Students List/${targetYear}`), 
    orderByChild('sid'), 
    equalTo(studentSid)
  );

  return get(studentQuery);
}
homew();
function showToast(val) {
    const toastElement = document.getElementById("toastMessage");
    const toast = new bootstrap.Toast(toastElement);
    document.querySelector(".toast-body").innerText = val;
    toast.show();
}
// register student start
  async function delay2() {
    const formTimer = setTimeout(() => {
    return;
  }, 5000);
  }
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
async function stadw(){
  const module = await import('./studentadd.js');
  const { strmfun, options3, ishowu, stformread } = module;
  strmfun(1);
  document.querySelectorAll("form")[1].addEventListener("submit", async function (event) {
    event.preventDefault();
    event.stopImmediatePropagation();

    const form = event.currentTarget;
	  document.querySelectorAll("form")[1].classList.add('d-none');
    document.getElementById("radial_chart_5").classList.remove('d-none');

    await go(1,  'Starting registration');
    
    let studentBasic =stformread('studentBasic');
    let studentforgrade = stformread('studentforgrade');
    let studentData = stformread('studentData');
      
	  await go(10,  'Preparing registration');
    let seq = await getNextStudentSeq(db, studentData.bh);
    let stid;
	  if (seq == null) {
	    // fallback: count-based id
	    let stlength = await getStudentsCountWithRetry(db, studentData.bh);
		  stlength = (stlength || 0) + 1;
		  stid = `hzst${studentData.bh}0${stlength}`;
	  } else {
	    const short = seq.toString(36).toUpperCase();
		  stid = `hzst${studentData.bh}${short}`;
	  }

	  await go(20, 'Preparing payload');
	  studentBasic= { ...studentBasic, sid: stid };
	  studentforgrade= { ...studentforgrade, sid: stid };
    const thepost = { ...studentData, ps: "12345678", t: serverTimestamp() }
	  const thepost2 = {...thepost, ...studentBasic}
	  ishowu(JSON.stringify(thepost2));
      
    await go(40, 'Processing student creation');
    var studentUid = 'unknown';
    var tryout1 = "";
    try {
      await go(45, 'Allocating account');
 	    const stemail = `${stid.toLowerCase()}@hyranzi.com`;
      const stpassword = "12345678";
      const secondaryApp  = initializeApp(firebaseConfig, "secondary");
      const secondaryAuth = getAuth(secondaryApp);

      await go(50, 'Creating user');
      const cred = await createUserWithEmailAndPassword(secondaryAuth, stemail, stpassword);
		  studentUid = cred.user.uid;

      await go(60, 'Setting profile');
      await updateProfile(cred.user, { displayName: studentBasic.fnm.split(":").join(" ") });
      showToast(`✅ Created user`);

      await go(75, 'Granting permission');
      await signOut(secondaryAuth);

      await go(85, 'Managing resources');
      await deleteApp(secondaryApp);

      await go(90, 'Saving...');
    } catch (err) {
	    document.querySelectorAll("form")[1].classList.remove('d-none');
      document.getElementById("radial_chart_5").classList.add('d-none');
      var tryout1 = "error"
    }
    if (tryout1 =="error"){
      await go(100, 'Registration Failed');
      showToast("Error occured! Please solve the problem to continue unless communicate the developer to fix the issue!");
      document.getElementById("radial_chart_5").classList.add('d-none');
	    document.querySelectorAll("form")[1].classList.remove("d-none");
    } else {
    thepost.uid = studentUid; 
    let updates = {};
	  updates['Students List/' + studentData.bh + '/' + studentUid] = studentBasic;
	  updates['Students Detail/' + studentData.bh + '/' + studentUid] = thepost;
	  updates['Students Grade/' + studentBasic.gr + '/Unallocated/' + studentUid] = studentforgrade;
		  const counterRef2 = ref(db, `counters/students/total`);
	  await update(ref(db), updates);
    await incrementSeq(db, "total", "students");
    document.getElementById("radial_chart_5").classList.add('d-none');
	  document.querySelector(".stinfo").classList.remove("d-none");

    await go(100, 'Registration complete');
    form.reset();   
    document.getElementById("radial_chart_5").classList.add('d-none');
	  document.querySelector(".stinfo").classList.remove("d-none");
    document.querySelector('.bUpload').innerText = '';
    document.querySelector('.newimage').innerHTML = `<i class="ri-image-add-fill me-1 text-primary fs-1"></i>
		  <label for="imageUpload" class="form-label d-block">Add image here...</label>`;
    }
  });
  
  var chart3 = new ApexCharts(document.querySelector("#radial_chart_5"), options3);
  chart3.render();
  
  async function smoothUpdate(target, step = 1, delay = 25) {
	  const current = (chart3?.w?.globals?.series?.[0] ?? 0) | 0;
	  const dir = target >= current ? 1 : -1;
	  for (let v = current; dir > 0 ? v <= target : v >= target; v += dir * step) {
	  	chart3.updateSeries([v]);
	  	await new Promise(r => setTimeout(r, delay));
	  }
  }
  async function go(target, label) {
	  chart3.updateOptions({ labels: [label] });
	  await smoothUpdate(target);
  }
  async function getStudentsCountWithRetry(db, year, retries = 10, delay = 500) {
    const studentsRef = ref(db, "Students List/" + year);
    for (let i = 0; i < retries; i++) {
      try {
        const snapshot = await get(studentsRef);
        if (snapshot.exists()) {
          return snapshot.size; // ✅ RTDB count
        } else {
          return 0;
        }
      } catch (error) {
        console.warn(`Attempt ${i + 1} failed: ${error.message}`);
        if (i < retries - 1) {
				  if(i===1){ await go(20,  'Checking Internet');} if(i===3){ await go(20,  'Retrying to connect');}
	  			if(i===5){ await go(20,  'Please check network');} if(i===7){ await go(20,  'Unable to connect');}
          if (i === 8) { await go(20,  'Network error'); }
          await new Promise(r => setTimeout(r, delay));
        } else {
	        document.querySelectorAll("form")[1].classList.remove('d-none');
          document.getElementById("radial_chart_5").classList.add('d-none');
          throw new Error("Failed to fetch students count after retries");
        } 
      }
    } 
  } 

  async function getNextStudentSeq(db, batch) {
	  try {
		  const counterRef = ref(db, `counters/students/${batch}`);
		  const result = await runTransaction(counterRef, (current) => {
			  return (current || 0) + 1;
		  });
		  if (result && result.snapshot) return result.snapshot.val();
  		return null;
	  } catch (err) {
		  console.warn('getNextStudentSeq failed', err);
  		return null;
	  }
  }
  document.getElementById("radial_chart_5").classList.add('d-none');

}

async function incrementSeq(db, batch, pos) {
  try {
    const counterRef = ref(db, `counters/${pos}/${batch}`);
    await update(ref(db), {
      [`counters/${pos}/${batch}`]: increment(1)
    });
    if(pos=="students"){stamtc = stamtc +1;} 
    else if(pos=="teachers"){ thamtc = thamtc +1;}
    return true;
  } catch (err) {
    console.warn('Increment failed', err);
    return false;
  }
}

// 2. To DECREASE the value by 1 (Without reading it first)
async function decrementStudentSeq(db, batch) {
  try {
    await update(ref(db), {
      [`counters/students/${batch}`]: increment(-1) // Negative number subtracts
    });
    return true;
  } catch (err) {
    console.warn('Decrement failed', err);
    return false;
  }
}






// list student start
async function stliw() {
    const module = await import('./studentlist.js');
    const { stlvar,showstprof } = module;
    
    let x = document.querySelector(".hk-pg-wrapper").innerHTML;
    document.querySelector(".hk-pg-wrapper").innerHTML = stlvar;
			gowindow('Students List');
    document.querySelector(".bchome").addEventListener('click', function(){
      homew();
    });
    //const uid = auth.currentUser?.uid;
    //const url = `https://ethiodreamschools-default-rtdb.firebaseio.com/Students List/${uid}.json`;
    async function getYears() {
      try {
        const res = await fetch("https://ethiodreamschools-default-rtdb.firebaseio.com/Students List.json?shallow=true");
        const data = await res.json();
        console.debug('getYears: fetched', data);
        if (!data || Object.keys(data).length === 0) {
          document.querySelector('.yrs').innerHTML = `<span class="text-danger">No years found.</span>`;
          return; // nothing to load
        }
        const yearsArr = Object.keys(data).sort((a, b) => Number(b) - Number(a));
        document.querySelector('.yrs').innerHTML = ``;
        // default to the first (latest) year
        const defaultYear = yearsArr[0];
        yearsArr.forEach((year,index) => {
          const isActive = year == defaultYear ? 'nav-link active' : 'nav-link';
          document.querySelector('.yrs').innerHTML += `
                  <li class="nav-item">
                      <a class="${isActive}" data-year="${year}" href="#">
                          <span class="nav-link-text">${year}</span>
                      </a>
                  </li>`;
        });
        // load the default year once
        if (defaultYear) rundata(defaultYear);
      } catch (error) {
        document.querySelector('.yrs').innerHTML = `<span class="text-danger">Error loading datas.</span>`;
        console.error(error);
      }
    }
    async function rundata(yr){
      document.querySelector('.tbinfos').innerText = "Loading data...";
      document.querySelector("tbody").innerHTML=`<tr><td colspan="6" class="text-center text-primary">Loading data...</td></tr>`;
      try {
        const res2 = await fetch("https://ethiodreamschools-default-rtdb.firebaseio.com/Students List/"+yr+".json");
        const data2 = await res2.json();
        if (!data2 || Object.keys(data2).length === 0) {
          console.debug('rundata: no students for', yr, data2);
          document.querySelector("tbody").innerHTML = `<tr><td colspan="6" class="text-center text-danger">No students found for the year ${yr}.</td></tr>`;
          document.querySelector('.tbinfos').innerText = "No data found for the year "+yr;
          return; // stop further processing
        } else {
          document.querySelector('.tbinfos').innerText = "Total Students: "+Object.keys(data2).length+" for the year "+yr;
          document.querySelector("tbody").innerHTML = ``;
        }
        Object.keys(data2).forEach((key,index) => {
          var y = data2[key];
          document.querySelector("tbody").innerHTML+=`
                                            <tr>
                                                <td class="stlbnum">${index+1}</td>
                                                <td>${y.sid||'N/A'}</td>
                                                <td>
                                                    <div>
                                                        <span class="fw-medium">${y.fnm? (y.fnm).split(":").join(' '):'N/A'}</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="d-flex flex-column">
                                                        <span class="text-muted"><i class="ri ri-phone-line"></i>${y.pno||'N/A'}</span>
                                                        <span class="text-muted"><i class="ri ri-mail-open-line"></i>${y.eml||'N/A'}</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="d-flex flex-column">
                                                        <div style="width:150px;" class="text-muted d-block"><i class="ri ri-building-2-line"></i> Class-${y.gr||'Not Allocated'}</div>
                                                        <div class="text-muted"><i class="ri ri-map-pin-2-line"></i> Section-${y.sec||'Not Allocated'}</div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="d-flex ">
                                                        <span data-id="${key}" class="stlb btn btn-icon btn-rounded btn-outline-primary me-1" title="View Profile"><span class="icon"><span class="feather-icon"><i data-feather="eye"></i></span></span></span>
                                                        <a href="student_edit.html" class="btn btn-icon btn-rounded btn-outline-warning me-1" title="Edit Student"><span class="icon"><span class="feather-icon"><i data-feather="edit"></i></span></span></a>
                                                        <a href="#" class="btn btn-icon btn-rounded btn-outline-danger" title="Delete Student"><span class="icon"><span class="feather-icon"><i data-feather="trash-2"></i></span></span></a>
                                                    </div>
                                                </td>
                                            </tr>`;
        });
        
  // next view button
  let buttons = document.querySelectorAll('.stlb');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', async function (e) {
      document.querySelector(".stlcont").classList.add("d-none");
      document.querySelector(".stlcont2").classList.remove("d-none");
      let dataId = this.dataset.id;
      try {
        var vsidy = data2[dataId]["sid"].replace("hzst", "").slice(0, 4);
        const res3 = await fetch(
          "https://ethiodreamschools-default-rtdb.firebaseio.com/Students Detail/" + vsidy + "/" + dataId + ".json"
        );
        const result = await res3.json();
        document.querySelector(".stvbody").innerHTML = "";
        document.querySelector(".stptitle").innerText = "";
        showstprof(data2[dataId],result,document.querySelector(".stvbody"),document.querySelector(".stptitle"));
        //document.querySelector(".stvbody").innerHTML += JSON.stringify(result);
      } catch (error) {
        console.error(error);
      }
      document.querySelector(".bchome2").addEventListener('click', function () {
        document.querySelector(".stlcont").classList.remove("d-none");
        document.querySelector(".stlcont2").classList.add("d-none");
      });
    });
  }

        feather.replace();
        // No DataTable init here (reverted to previous behavior)
      } catch (error) {
         console.error('rundata error for', yr, error);
         document.querySelector("tbody").innerHTML = `<tr><td colspan="6" class="text-center text-danger">Error loading students for the year ${yr}.</td></tr>`;
         document.querySelector('.tbinfos').innerText = "Error loading data for the year "+yr;
      }
    }
    await getYears();
    // Delegate clicks: listen on .yrs and handle clicks on links
    document.querySelector('.yrs').addEventListener('click', function(e){
      const a = e.target.closest('a[data-year]');
      if (!a) return;
      // mark active link
      document.querySelectorAll('.yrs a').forEach(x => x.classList.remove('active'));
      a.classList.add('active');
      const year = a.getAttribute('data-year');
      if (year) rundata(year);
    });
		showToast("welcome to hyranzi school system");






  }





  
  
  // student allocation
async function stalw() {
  let x = document.querySelector(".hk-pg-wrapper").innerHTML;
  document.querySelector(".hk-pg-wrapper").innerHTML = stao;
	gowindow('Student Allocation');
  //setting the html
  document.querySelector(".bchome").addEventListener('click', function(){
    homew();
  });
  const tbody = document.querySelector('#student_allocation_table tbody');
  const tableInfo = document.getElementById('table-info');
  //let dataTableInstance = null;
    
  // cache classes per gradeCode to avoid DOM timing issues
  const classesCache = {};
  // Map UI grade tabs (gradeKey) to student.gr values
  const gradeCodeMap = {
    'grade9': 'G9',
    'grade10': 'G10',
    'grade11-natural': 'G11NS',
    'grade11-social': 'G11SS',
    'grade12-natural': 'G12NS',
    'grade12-social': 'G12SS',
    'Completed': 'Gcomplete',
    'Transferred': 'Gout',
    'Unallocated': 'Gwait'
  };
  let activeGradeKey = 'grade9';
  let activeGradeCode = gradeCodeMap[activeGradeKey];
  let activeClass = 'Unallocated';
  async function setupGradeTabs() {
    document.querySelectorAll('#main-grade-tabs .nav-link').forEach(link => {
      link.addEventListener('click', async function(e) {
        e.preventDefault();
        document.querySelectorAll('#main-grade-tabs .nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');

        activeGradeKey = this.getAttribute('data-grade-key');
        activeGradeCode = gradeCodeMap[activeGradeKey] || activeGradeKey;
        activeClass = 'Unallocated';

        // load classes then students
        await loadClassesForGrade(activeGradeKey);
      });
    });
  }
    
  async function loadClassesForGrade(gradeKey) {
    const classTabsContainer = document.getElementById('class-tabs');
    classTabsContainer.innerHTML = '';

    // Unallocated tab
    const unallocatedTab = document.createElement('li');
    unallocatedTab.className = 'nav-item';
    unallocatedTab.innerHTML = `<a class="nav-link active" data-class-name="Unallocated" href="#">Unallocated</a>`;
    classTabsContainer.appendChild(unallocatedTab);
    let classes = "";
    try {
      const gradeCode = gradeCodeMap[gradeKey] || 'G9';
      const classesRef = ref(db, `Classes/${gradeCode}`);
      const snap = await get(classesRef);
      const classes = snap.exists() ? snap.val() : null;

        // cache classes by gradeCode
      classesCache[gradeCode] = classes || null;

      if (classes) {
        Object.keys(classes).forEach(className => {
          const capacity = classes[className];
          const label = capacity ? `${className} (${capacity})` : className;
          const li = document.createElement('li');
          li.className = 'nav-item';
          li.innerHTML = `<a class="nav-link" data-class-name="${className}" href="#">${label}</a>`;
          classTabsContainer.appendChild(li);
        });
      }
    } catch (err) {
      console.error("Error loading classes:", err);
      classesCache[gradeCodeMap[gradeKey] || gradeKey] = null;
    }

    setupClassTabs(classTabsContainer, JSON.stringify(classes));
    // after classes loaded, load students (ensures options available)
    await loadStudents(activeGradeCode, activeClass);
  }

  function setupClassTabs(container,classes) {
    container.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        container.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        console.log(classes);
        activeClass = this.getAttribute('data-class-name') || 'Unallocated';
        loadStudents(activeGradeCode, activeClass);
      });
    });
  }

  async function loadStudents(gradeCode, className) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-primary">Loading students...</td></tr>';
    tableInfo.textContent = `Loading students for ${gradeCode} — ${className}`;

    try {
      const snap = await get(ref(db, `Students Grade/${gradeCode}/${className}`));
      if (!snap.exists()) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No students found in the database.</td></tr>`;
        tableInfo.textContent = `No students`;
        return;
      } else {
        const all = snap.val();
        let classshow ="";
        Object.keys(gradeCodeMap).forEach(classkey=>{
          classshow += `<option ${gradeCode==gradeCodeMap[classkey]?"selected":""} value='${gradeCodeMap[classkey]}'>${classkey}</option>`;
        });
      let snap2 = await get(ref(db, `Classes/`));
      let classes2 = snap2.exists() ? snap2.val() : null;
        let sectionshow = "<option selected>Unallocated</option>";
        Object.keys(classes2[gradeCode]).forEach(classkey=>{
          sectionshow += `<option value="${classkey}">${classkey}</option>`
        });
        tbody.innerHTML = '';
        Object.keys(all).forEach((classk,index) => {
          tbody.innerHTML += `
            <tr>
              <td class="text-center text-muted">${index+1}</td>
              <td class="text-start text-muted">ID: ${all[classk]["sid"]}<br>Name: ${all[classk]["fnm"].split(":").join(" ")}</td>
              <td class="text-center text-muted">${all[classk]["sex"].split(":").join(" ")}</td>
              <td class="text-center text-muted">${all[classk]["sid"].slice(4, -1)}</td>
              <td class="text-center text-muted">Grade 9</td>
              <td class="text-center text-muted">Unallocated</td>
              <td class="text-center text-muted">
              
              <div class="input-group">
                <select class="applif form-select form-select-sm" aria-label="select class">
                  ${classshow}
                </select>
                <select class="form-select form-select-sm" aria-label="Small select example">
                  ${sectionshow}
                </select>
              </div>
              <button class="btn btn-primary applix" data-key="${classk}" style="--bs-btn-padding-y: .25rem; --bs-btn-padding-x: .5rem; --bs-btn-font-size: .75rem;">Apply</button>
              </td>
            </tr>`;
            });
          tableInfo.textContent = `Showing students for ${gradeCode} — ${className}`;
          document.querySelectorAll(".applif").forEach(Obj=>{
            Obj.addEventListener('change', async function(){
              const fkey = this.value; 
              const inputGroup = this.closest('.input-group');
              const sectionlist = inputGroup.querySelectorAll('.form-select')[1];
              sectionlist.innerHTML = `<option selected>Unallocated</option>`;
              if (classes2 && classes2[fkey]) {
                Object.keys(classes2[fkey]).forEach(classkey => {
                  sectionlist.innerHTML += `<option value="${classkey}">${classkey}</option>`;
                });
              } else {
                sectionlist.innerHTML = `<option selected>Unallocated</option>`;
              }
            });
          });
          document.querySelectorAll(".applix").forEach(Obj=>{
            Obj.addEventListener('click', async function(){
              const ckey = this.dataset.key; 
              const inputGroup = this.previousElementSibling; 
              const classSelect = inputGroup.querySelectorAll('.form-select')[0];
              const sectionSelect = inputGroup.querySelectorAll('.form-select')[1];
              const selectedClass = classSelect.value;
              const selectedSection = sectionSelect.value;
              const oldRef = ref(db, `Students Grade/${gradeCode}/${className}/${ckey}`);
              const newRef = ref(db, `Students Grade/${selectedClass}/${selectedSection}/${ckey}`);
              try {
                const snapshot = await get(oldRef);
                if (snapshot.exists()) {
                  const data = snapshot.val();
                  const ditr1 = ref (db, `Students List/${data["sid"].slice(4, -1)}/${ckey}/gr`);
                  const ditr2 = ref (db, `Students List/${data["sid"].slice(4, -1)}/${ckey}/sec`);
                  await set(ditr1, selectedClass);
                  await set(ditr2, selectedSection);
                  await set(newRef, data);
                  await remove(oldRef);
                  showToast("completed");
                  loadStudents(gradeCode, className);
              const stRef = ref(db, `Students List/${gradeCode}/${className}/${ckey}`);
                  await set()
                } else {
                  alert("No data found at the original path.");
                }
              } catch (error) {
                console.error("Error moving data:", error);
              }
            });
          });


      }

        // const filtered = [];

        /*
        // Flatten year -> uid -> student
        for (const [batch, group] of Object.entries(all)) {
          if (!group) continue;
          for (const [uid, data] of Object.entries(group)) {
              if (!data) continue;
              // ensure field names tolerant
              const studentGrade = (data.gr || data.grade || '').toString();
              if (studentGrade === String(gradeCode)) {
                  const s = Object.assign({}, data);
                  s._uid = uid;
                  s._batch = batch;
                  filtered.push(s);
              }
          }
        }

        console.debug('loadStudents: filtered count', filtered.length);

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No students in ${className} for ${gradeCode}.</td></tr>`;
            tableInfo.textContent = `0 students`;
            return;
        }
        */

        // render rows
        //const rows = filtered.map(s => createStudentRow(s, className)).join('');
        //const rows = createStudentRow(all, "G10")
        //tableInfo.textContent = `Showing ${filtered.length} students for ${gradeCode} / ${className}`;

    } catch (err) {
        console.error('loadStudents error', err);
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-danger">Error loading students: ${err && err.message ? err.message : err}</td></tr>`;
        tableInfo.textContent = `Error`;
    }
}

function createStudentRow(s, c) {
  var currentView = c;
    const studentName = s[c]['Unallocated'].fnm ? s[c]['Unallocated'].fnm.split(":").join(' ') : (s.enm || 'N/A');
    const studentId = s[c]['Unallocated'].sid || s[c]['Unallocated'].stid || (s[c]['Unallocated']._uid ? s[c]['Unallocated']._uid.substring(0,8) : 'N/A');
    const currentSection = (s[c]['Unallocated'].sec || s[c]['Unallocated'].section || 'unallocated').toString();
    const gradeCode = s[c]['Unallocated'].gr || s[c]['Unallocated'].grade || '';

    // get available classes for this grade from cache, fallback to empty array
    const classObj = classesCache[gradeCode] || null;
    let available = [];
    if (classObj && typeof classObj === 'object') {
        available = Object.keys(classObj);
    } else {
        // fallback: read any existing class-tabs labels
        available = Array.from(document.querySelectorAll('#class-tabs .nav-link'))
                         .map(t => t.getAttribute('data-class-name'))
                         .filter(n => n && n !== 'Unallocated');
    }

    // build options safely even if available is empty
    const options = available.length ? available.map(cls => `<option value="${cls}">${cls}</option>`).join('') : '<option value="">(no classes)</option>';

    if (currentView === 'Unallocated') {
        return `<tr data-uid="${s._uid}" data-batch="${s._batch}">
                    <td>${studentId}</td>
                    <td>${escapeHtml(studentName)}</td>
                    <td>${escapeHtml(gradeCode || 'N/A')}</td>
                    <td>${escapeHtml(currentSection !== 'unallocated' ? currentSection : 'Unallocated')}</td>
                    <td>
                        <select class="form-select form-select-sm alloc-section" style="width:140px; display:inline-block;">
                            <option value="">Select Class</option>
                            ${options}
                        </select>
                        <button class="btn btn-success btn-sm btn-allocate ms-2" data-uid="${s._uid}" data-batch="${s._batch}">Allocate</button>
                    </td>
                </tr>`;
    } else {
        return `<tr data-uid="${s._uid}" data-batch="${s._batch}">
                    <td>${studentId}</td>
                    <td>${escapeHtml(studentName)}</td>
                    <td>${escapeHtml(gradeCode || 'N/A')}</td>
                    <td>${escapeHtml(currentSection !== 'unallocated' ? currentSection : 'Unallocated')}</td>
                    <td>
                        <button class="btn btn-danger btn-sm btn-unallocate" data-uid="${s._uid}" data-batch="${s._batch}">Unallocate</button>
                    </td>
                </tr>`;
    }
}

// small helper to avoid injecting raw HTML
function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// Use delegated handlers on tbody so they persist across re-renders
tbody.addEventListener('click', async (e) => {
    const allocBtn = e.target.closest('.btn-allocate');
    const unallocBtn = e.target.closest('.btn-unallocate');

    if (allocBtn) {
        const tr = allocBtn.closest('tr');
        const uid = allocBtn.dataset.uid;
        const batch = allocBtn.dataset.batch;
        const select = tr.querySelector('.alloc-section');
        const section = select ? select.value : null;
        if (!section) { alert('Please select a class.'); return; }
        allocBtn.disabled = true;
        try {
            const studentsListPath = `Students List/${batch}/${uid}`;
            const updates = {};
            updates[`${studentsListPath}/sec`] = section;
            await update(ref(db), updates);
            await loadStudents(activeGradeCode, activeClass);
        } catch (err) {
            console.error("Allocation error:", err);
            alert('Allocation failed. See console.');
        } finally {
            allocBtn.disabled = false;
        }
        return;
    }

    if (unallocBtn) {
        const uid = unallocBtn.dataset.uid;
        const batch = unallocBtn.dataset.batch;
        if (!confirm('Unallocate this student?')) return;
        unallocBtn.disabled = true;
        try {
            const studentsListPath = `Students List/${batch}/${uid}`;
            const updates = {};
            updates[`${studentsListPath}/sec`] = 'unallocated';
            await update(ref(db), updates);
            await loadStudents(activeGradeCode, activeClass);
        } catch (err) {
            console.error("Unallocation error:", err);
            alert('Unallocation failed. See console.');
        } finally {
            unallocBtn.disabled = false;
        }
        return;
    }
});

    setupGradeTabs();
    // ensure first grade loads classes then students
    loadClassesForGrade(activeGradeKey);





  }
















  // class registration
  function csrgw() {
			gowindow('Class Registration');
    let x = document.querySelector(".hk-pg-wrapper").innerHTML;
    document.querySelector(".hk-pg-wrapper").innerHTML = rcsvar;
    //setting the html
    document.querySelector(".bchome").addEventListener('click', function(){
      homew();
    });

    const GRADE_9_CLASSES_REF = "Classes/G9"; // Database path for Grade 9 classes
    // --- DOM Elements ---
    const registrationForm = document.querySelector('#grade-9 form');
    const classNameInput = document.getElementById('className');
    const capacityInput = document.getElementById('student_capacity');
    const classesTableBody = document.querySelector('#grade-9 .card-body table tbody');
    const totalClassesText = document.querySelector('#grade-9 .card-body p.text-muted');
    const tabLinks = document.querySelectorAll('.nav-line .nav-link');
    const tabPanes = document.querySelectorAll('.tab-content .tab-pane');
    let classed = "";
    let clref = "Classes/G9";

    function createClassRow(key, classData) {
    return `<tr data-class-key="${key}">
              <td>${key}</td>
              <td>${classData}</td>
              <td>
                <button class="btn btn-danger btn-sm delete-class-btn" data-class-key="${key}">Delete</button>
              </td>
            </tr>
          `;
    }

/**
 * Handles the tab switching logic.
 */
function setupTabSwitching() {
    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetPane = document.getElementById(targetId);
						var coga = document.querySelectorAll(".cog");
            // Activate the target pane
            if (targetPane) {
                //targetPane.classList.add('show', 'active');
            }
						if(targetId == "9"){
		          clref ="Classes/G9";
              updatetb(classed, targetId);
							coga[0].innerText="Class Registration for Grade 9";
							coga[1].innerText="Grade 9 Registered Classes List";
						} else if(targetId == "10"){
		          clref ="Classes/G10";
              updatetb(classed, targetId);
							coga[0].innerText="Class Registration for Grade 10";
							coga[1].innerText="Grade 10 Registered Classes List";
						} else if(targetId == "11NS"){
		          clref ="Classes/G11NS";
              updatetb(classed, targetId);
							coga[0].innerText="Class Registration for Grade 11 Natural Science";
							coga[1].innerText="Grade 11 Natural Science Registered Classes List";
						} else if(targetId == "11SS"){
		          clref ="Classes/G11SS";
              updatetb(classed, targetId);
							coga[0].innerText="Class Registration for Grade 11 Social Science";
							coga[1].innerText="Grade 11 Social Science Registered Classes List";
						} else if(targetId == "12NS"){
		          clref ="Classes/G12NS";
              updatetb(classed, targetId);
							coga[0].innerText="Class Registration for Grade 12 Natural Science";
							coga[1].innerText="Grade 12 Natural Science Registered Classes List";
						} else if(targetId == "12SS"){
		          clref ="Classes/G12SS";
              updatetb(classed, targetId);
							coga[0].innerText="Class Registration for Grade 12 Social Science";
							coga[1].innerText="Grade 12 Social Science Registered Classes List";
						}
        });
    });
}

function registerClass(name, capacity) {
    document.querySelector('#grade-9 .error')?.classList?.add('d-none');
    if (!name || capacity <= 0) {
        document.querySelector('#grade-9 .error').textContent = 'Please enter a valid class name and capacity.';
        document.querySelector('#grade-9 .error').classList.remove('d-none');
        return;
    }
		const loginButton = document.querySelector("form button[type='submit']");
		loginButton.innerText = "Registering...";
    loginButton.disabled = true;
    var classin={};
		classin[name]=capacity;
    const newClassRef = update(ref(db, clref), classin)
    .then(() => {
      registrationForm.reset(); // Clear the form
      showToast("Registered");
    })
    .catch((error) => {
      document.querySelector('#grade-9 .error').textContent = 'Failed to register class.';
      document.querySelector('#grade-9 .error').classList.remove('d-none');
    }).finally(()=>{
      loginButton.disabled = false;
		  loginButton.innerText = "Register";
      
    });
}

/**
 * Deletes a class from the database.
 * @param {string} classKey - The Firebase key of the class to delete.
 */
function deleteClass(classKey) {
    if (confirm("Are you sure you want to delete this class? This action cannot be undone.")) {
        const classRef = ref(db, `${GRADE_9_CLASSES_REF}/${classKey}`);
        remove(classRef)
            .then(() => {
                // UI update is handled by the onValue listener
                alert("Class deleted successfully!");
            })
            .catch((error) => {
                console.error("Error deleting class: ", error);
                alert("Failed to delete class. See console for details.");
            });
    }
}


/**
 * Sets up a real-time listener to fetch and display classes.
 */
function setupRealTimeListener() {
    const classesRef = ref(db, "Classes");
    
    // Listen for data changes in real-time
    onValue(classesRef, (snapshot) => {
        classed = snapshot.val();
        if (classed) {
            updatetb(classed,'9');
          setupTabSwitching(classed);
            
        } else {
            // Handle case with no classes
            classesTableBody.innerHTML = '<tr><td colspan="4" class="text-center">No classes registered yet for this grade.</td></tr>';
            totalClassesText.textContent = `Total Classes: 0`;
        }
        

        // Re-attach delete listeners after the table has been repopulated
        setupDeleteListeners();

    }, (error) => {
        console.error("Error fetching classes: ", error);
        classesTableBody.innerHTML = `<tr><td colspan="4" class="text-center text-danger">Error loading classes.</td></tr>`;
    });
}

/**
 * Sets up event listeners for delete buttons.
 * This needs to be called after the table content is updated.
 */
function setupDeleteListeners() {
    // Select all newly created delete buttons
    document.querySelectorAll('.delete-class-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const classKey = e.target.dataset.classKey;
            deleteClass(classKey);
        });
    });
}

// --- Event Listeners and Initialization ---

// 1. Handle Form Submission
registrationForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop the default form submission
    
    const className = classNameInput.value.trim();
    const capacity = parseInt(capacityInput.value, 10);
    
    registerClass(className, capacity);
});

// 2. Initialize Real-time Listener and Tab Switching
    setupRealTimeListener();


    
function updatetb(classrs,gr){
  var y = 'G'+gr;
	if(classrs['G'+gr] == undefined){
        classesTableBody.innerHTML = '<tr><td colspan="4" class="text-center">No classes registered yet for this grade.</td></tr>';
        totalClassesText.textContent = `Total Classes: 0`;
    } else {
        classesTableBody.innerHTML = '';
    Object.entries(classrs[y]).forEach(([key, data]) => {
                classesTableBody.innerHTML += createClassRow(key, data);
    });
    totalClassesText.textContent = `Total Classes: ${classrs[y].length}`;
	}
}







  }






  

// register teacher start

  async function thrgw(){
    const module = await import('./studentadd.js');
    const { strmfun, options3 } = module;
    strmfun(2);
    
// 1) Smooth updater (no flicker, works with Apex animation)
async function smoothUpdate(target, step = 1, delay = 25) {
  const current = (chart3?.w?.globals?.series?.[0] ?? 0) | 0;
  const dir = target >= current ? 1 : -1;
  for (let v = current; dir > 0 ? v <= target : v >= target; v += dir * step) {
    chart3.updateSeries([v]);
    await new Promise(r => setTimeout(r, delay));
  }
}

// 2) Handy helper: set label + animate
async function go(target, label) {
  chart3.updateOptions({ labels: [label] });
  await smoothUpdate(target);
}

// 3) Correct students count for Realtime Database
async function getStudentsCountWithRetry(db, retries = 10, delay = 500) {
  const teacherRef = ref(db, "Teachers%20List/index.html");
  for (let i = 0; i < retries; i++) {
    try {
      const snapshot = await get(teacherRef);
      if (snapshot.exists()) {
        return snapshot.size; // ✅ RTDB count
      } else {
        return 0;
      }
    } catch (error) {
      console.warn(`Attempt ${i + 1} failed: ${error.message}`);
      if (i < retries - 1) {
				if(i===1){
          await go(20,  'Checking Internet');}
				if(i===3){
          await go(20,  'Retrying to connect');}
				if(i===5){
          await go(20,  'Please check network');}
				if(i===7){
          await go(20,  'Unable to connect');}
        if (i === 8) {
          await go(20,  'Network error');
				}
        await new Promise(r => setTimeout(r, delay));
      } else {
	      document.querySelectorAll("form")[1].classList.remove('d-none');
        document.getElementById("radial_chart_5").classList.add('d-none');
        throw new Error("Failed to fetch teachers count after retries");
      }
    }
  }
}

async function getNextTeacherSeq(db) {
	try {
		const counterRef3 = ref(db, 'counters/teachers/count');
		const result = await runTransaction(counterRef3, (current) => {
			return (current || 0) + 1;
		});
		if (result && result.snapshot) {
			return result.snapshot.val();
		}
		return null;
	} catch (err) {
		console.warn('getNextTeacherSeq failed', err);
		return null;
	}
}
document.getElementById("radial_chart_5").classList.add('d-none');
// 4) Submit handler (preventDefault FIRST, then animate)
document.querySelectorAll("form")[1].addEventListener("submit", async function (event) {
  event.preventDefault();               // ✅ do this BEFORE any await
  event.stopImmediatePropagation();     // avoids double submits if multiple listeners

  const form = event.currentTarget;
	document.querySelectorAll("form")[1].classList.add('d-none');
  document.getElementById("radial_chart_5").classList.remove('d-none');

  await go(1,  'Starting registration');

  const formData = new FormData(form);
  const formcontrols   = document.getElementsByClassName('form-control');
  const formselections = document.getElementsByClassName('form-select');

  await go(5,  'Reading fields');

	var teacherBasic = {
    fnm: formcontrols[1]?.value.trim()+':'+formcontrols[2]?.value.trim()+':'+formcontrols[3]?.value.trim(),
    sex: formselections[0]?.value.trim(),
    eml: formcontrols[5]?.value.trim(),
    pno: formcontrols[4]?.value.trim(),
    fos: formcontrols[6]?.value.trim()
	}
  var teacherData = {
		cby: auth.currentUser?.email || 'unknown',
    loe: formselections[1]?.value.trim(),
    yoe: formcontrols[7]?.value.trim(),
    yog: formcontrols[8]?.value.trim(),
    age: formcontrols[9]?.value.trim(),
    adr: formcontrols[10]?.value.trim(),
    nat: formselections[2]?.value.trim(),
    dis: formselections[3]?.value.trim(),
    dde: formcontrols[11]?.value.trim(),
    djh: formcontrols[12]?.value.trim(),
    sry: formcontrols[13]?.value.trim(),
    wdu: formcontrols[14]?.value.trim(),
    enm: formcontrols[15]?.value.trim(),
    ern: formcontrols[16]?.value.trim(),
    epno: formcontrols[17]?.value.trim(),
    eadr: formcontrols[18]?.value.trim(),
    mtdes: formcontrols[19]?.value.trim(),
		desig: "Teacher",
		ss: "a",
    img: document.querySelector('.bUpload').innerText
  };
	
  Object.keys(teacherData).forEach(k => { if (!teacherData[k]) delete teacherData[k]; });
  Object.keys(teacherBasic).forEach(k => { if (!teacherBasic[k]) delete teacherBasic[k]; });

	await go(10,  'Connecting to database');

	// Generate a short, non-repeating teacher id
	let seq = await getNextTeacherSeq(db);
	if (seq == null) {
		// Fallback when transaction fails: use count (less ideal but safe)
		const telength = await getStudentsCountWithRetry(db) || 0;
		teacherBasic = { ...teacherBasic, teid: `hzth${telength}` };
	} else {
		// Shorten by encoding in base36 and uppercase for readability
		const short = seq.toString(36).toUpperCase();
		teacherBasic = { ...teacherBasic, teid: `hzth${short}` };
	}

		const thepost = { ...teacherData, ps: "012345678", t: serverTimestamp() };
		// Do not preview or show the 'done' UI until auth and DB write succeed.

  await go(40, 'Processing teacher creation');
	let teacherUid = 'unknown';

	let authFailed = false;
	let secondaryApp = null;
	let secondaryAuth = null;
	try {
		await go(45, 'Allocating account');
		// Derive a unique email from the generated teid to avoid collisions
		const teemail = `${teacherBasic.teid.toLowerCase()}@hyranzi.com`;
		const tepassword = "012345678";

		secondaryApp  = initializeApp(firebaseConfig, "secondary");
		secondaryAuth = getAuth(secondaryApp);

		await go(50, 'Creating user');
		const cred = await createUserWithEmailAndPassword(secondaryAuth, teemail, tepassword);
		teacherUid = cred.user.uid;

		await go(60, 'Setting profile');
		await updateProfile(cred.user, { displayName: teacherBasic.fnm.split(":").join(" ") });

		showToast(`✅ Created user`);

		await go(75, 'Granting permission');
		await signOut(secondaryAuth);

		await go(85, 'Managing resources');
		await deleteApp(secondaryApp);
		secondaryApp = null;

		await go(90, 'Saving to database');
	} catch (err) {
		// mark failure so we won't write DB records below
		authFailed = true;
		// restore UI
		document.querySelectorAll("form")[1].classList.remove('d-none');
		document.getElementById("radial_chart_5").classList.add('d-none');
		// improve common error messages
		let msg = err.message || String(err);
		if (err.code === 'auth/email-already-in-use' || msg.includes('email-already-in-use')) {
			msg = 'The generated teacher email is already in use. Try again or use a different identifier.';
		}
		showToast(`❌ ${msg}`);
		console.error(err);
		// cleanup secondary app if it wasn't deleted
		try { if (secondaryAuth) await signOut(secondaryAuth); } catch (e) { /* ignore */ }
		try { if (secondaryApp) await deleteApp(secondaryApp); } catch (e) { /* ignore */ }
	}

	// Save to Realtime DB (multi-path atomic update)
	// If auth failed, abort before attempting DB writes or showing completion UI
	if (authFailed) {
		return;
	}
	thepost.uid = teacherUid;
	// If we have a uid from the created user, write both paths under that uid.
	// Use computed keys for multi-path update to write atomically.
	if (teacherUid && teacherUid !== 'unknown') {
		const updates = {};
		updates[`Teachers List/${teacherUid}`] = teacherBasic;
		updates[`Teachers Detail/${teacherUid}`] = thepost;
		await update(ref(db), updates);
    await incrementSeq(db,"total","teachers");
		// Update the UI with final uid/teid after successful write
		const finalShow = { ...thepost, ...teacherBasic, teid: teacherBasic.teid };
		ishowu2(JSON.stringify(finalShow));
	} else {
		// Fallback: generate a new key and write both paths using that key.
		const newRef = push(ref(db, 'Teachers List'));
		const newKey = newRef.key;
		thepost.uid = newKey;
		const updates = {};
		updates[`Teachers List/${newKey}`] = teacherBasic;
		updates[`Teachers Detail/${newKey}`] = thepost;
		await update(ref(db), updates);
		const finalShow = { ...thepost, ...teacherBasic, teid: teacherBasic.teid };
		ishowu2(JSON.stringify(finalShow));
	}

  document.getElementById("radial_chart_5").classList.add('d-none');
	document.querySelector(".teinfo").classList.remove("d-none");

  await go(100, 'Registration complete');
	

  // Safe reset AFTER everything finishes
  form.reset();   
  document.getElementById("radial_chart_5").classList.add('d-none');
	document.querySelector(".teinfo").classList.remove("d-none");
	                                  // ✅ use the form reference
  document.querySelector('.bUpload').innerText = '';
  document.querySelector('.newimage').innerHTML = `<i class="ri-image-add-fill me-1 text-primary fs-1"></i>
		 <label for="imageUpload" class="form-label d-block">Add image here...</label>`;
});

var chart3 = new ApexCharts(document.querySelector("#radial_chart_5"), options3);
chart3.render();

		
      function showToast(val) {
            const toastElement = document.getElementById("toastMessage");
            const toast = new bootstrap.Toast(toastElement);
            document.querySelector(".toast-body").innerText = val;
            toast.show();
        }
		



  }

// register teacher end









// teachers list start
  async function thliw() {
			gowindow('Teachers List');
    let x = document.querySelector(".hk-pg-wrapper").innerHTML;
    document.querySelector(".hk-pg-wrapper").innerHTML = thlvar;
    //setting the html
    document.querySelector(".bchome").addEventListener('click', function(){
      homew();
			gowindow('Dashboard');
    });

				// Simple loader: fetch all teachers and render them in a flat table.
				const RTDB_BASE = 'https://ethiodreamschools-default-rtdb.firebaseio.com/';
				async function loadTeachers() {
					document.querySelector('.tbinfos').innerText = "Loading teachers...";
					document.querySelector('tbody').innerHTML = `<tr><td colspan="6" class="text-center text-primary">Loading data...</td></tr>`;
					try {
						const listUrl = `${RTDB_BASE}/${encodeURIComponent('Teachers List')}.json`;
						const res = await fetch(listUrl);
						if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
						const data = await res.json();
						if (!data || Object.keys(data).length === 0) {
							document.querySelector('tbody').innerHTML = `<tr><td colspan="6" class="text-center text-danger">No teachers found.</td></tr>`;
							document.querySelector('.tbinfos').innerText = "No teachers found";
							return;
						}

						// flatten possible year-grouped data into a single array of teacher objects
						let teachers = [];
						// iterate top-level entries so we can keep DB keys
						Object.entries(data).forEach(([topKey, topVal]) => {
							if (topVal && (topVal.teid || topVal.fnm || topVal.pno)) {
								// flat entry at Teachers List/{topKey}
								teachers.push({ ...topVal, _key: topKey });
							} else if (topVal && typeof topVal === 'object') {
								// year-grouped: each child key under topKey is a teacher object
								Object.entries(topVal).forEach(([subKey, child]) => {
									if (child) teachers.push({ ...child, _key: subKey, _parent: topKey });
								});
							}
						});

						document.querySelector('.tbinfos').innerText = "Total Teachers: "+teachers.length;
						document.querySelector('tbody').innerHTML = '';
						teachers.forEach((y, index) => {
							const dbKey = y._key || y.uid || '';
							document.querySelector('tbody').innerHTML += `
							<tr data-dbkey="${dbKey}">
												<td>${index + 1}</td>
								<td>${y.teid || y.uid || 'N/A'}</td>
								<td>
									<div class="d-flex align-items-center">
										<div class="avatar avatar-rounded avatar-sm me-2">
											<img src="${y.img || 'assets/img/no-avatar_male.jpg'}" alt="teacher" class="avatar-img">
										</div>
										<div>
											<span class="fw-medium">${y.fnm? (y.fnm).split(":").join(' '):'N/A'}</span>
										</div>
										</div>
									</td>
								<td>
									<div class="d-flex flex-column">
										<span class="text-muted"><i class="ri ri-phone-line"></i>${y.pno||'N/A'}</span>
										<span class="text-muted"><i class="ri ri-mail-open-line"></i>${y.eml||'N/A'}</span>
									</div>
								</td>
								<td>
									<div class="d-flex flex-column">
										<div style="width:150px;" class="text-muted d-block"><i class="ri ri-building-2-line"></i> Field-${y.fos||'Not Specified'}</div>
										<div class="text-muted"><i class="ri ri-map-pin-2-line"></i> Dept-${y.wdu||'Not Specified'}</div>
									</div>
								</td>
								<td>
									<div class="d-flex">
													<a href="teacher_profile.html" class="btn btn-icon btn-rounded btn-outline-primary me-1" title="View Profile"><span class="icon"><span class="feather-icon"><i data-feather="eye"></i></span></span></a>
													<a href="teacher_edit.html" class="btn btn-icon btn-rounded btn-outline-warning me-1" title="Edit Teacher"><span class="icon"><span class="feather-icon"><i data-feather="edit"></i></span></span></a>
													<button data-key="${dbKey}" data-parent="${y._parent||''}" class="btn btn-icon btn-rounded btn-outline-danger btn-delete-teacher" title="Delete Teacher"><span class="icon"><span class="feather-icon"><i data-feather="trash-2"></i></span></span></button>
									</div>
								</td>
							</tr>`;
						});
						feather.replace();

						// (Re)initialize DataTable so DOM changes are reflected
						try {
							if (window.jQuery && $.fn && $.fn.DataTable) {
								if ($.fn.DataTable.isDataTable('#studentsTable')) {
									$('#studentsTable').DataTable().clear().destroy();
								}
								$('#studentsTable').DataTable({
									responsive: true,
									columnDefs: [{ orderable: false, targets: -1 }]
								});
							}
						} catch (dtErr) { console.warn('DataTable init error', dtErr); }

						// wire delete buttons (pass parent if present)
							document.querySelectorAll('.btn-delete-teacher').forEach(btn => {
								btn.addEventListener('click', async function () {
									const key = this.getAttribute('data-key');
									const parent = this.getAttribute('data-parent') || '';
									if (!key) { showToast('Unable to determine teacher key for delete'); return; }
									try {
										await deleteTeacher(key, parent);
										showToast('Teacher deleted');
										await loadTeachers();
									} catch (err) {
										console.error(err);
										showToast('Delete failed');
									}
								});
							});

						// delete helper: remove Teachers Detail/{key} and any Teachers List entries that reference this teacher (flat or year-grouped)
						async function deleteTeacher(key, parent) {
							if (!confirm('Delete this teacher? This will remove both Teachers Detail and Teachers List entries.')) return;
							// Build a single multi-path update where each path to delete is set to null
							const updates = {};
							// Delete detail node
							updates[`Teachers Detail/${key}`] = null;

							// If parent provided (year-group), delete that specific child path as well
							if (parent) {
								updates[`Teachers List/${parent}/${key}`] = null;
							}

							// Find any other list entries that reference this key. We'll fetch Teachers List and search for entries with uid/key matching.
							const listUrl = `${RTDB_BASE}/${encodeURIComponent('Teachers List')}.json`;
							const res = await fetch(listUrl);
							if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
							const listData = await res.json();
							if (listData) {
								Object.entries(listData).forEach(([k, v]) => {
									if (!v) return;
									if (v && (v.teid || v.fnm || v.pno)) {
										// flat entry
										if (k === key || v.uid === key) updates[`Teachers List/${k}`] = null;
									} else if (v && typeof v === 'object') {
										// year-grouped: iterate children
										Object.entries(v).forEach(([subk, subv]) => {
											if (!subv) return;
											if (subk === key || subv.uid === key) updates[`Teachers List/${k}/${subk}`] = null;
										});
									}
								});
							}

							// send the multi-path PATCH
							const patchUrl = `${RTDB_BASE}/.json`;
							const resp = await fetch(patchUrl, {
								method: 'PATCH',
								headers: { 'Content-Type': 'application/json' },
								body: JSON.stringify(updates)
							});
							if (!resp.ok) throw new Error(`Delete failed: HTTP ${resp.status} ${resp.statusText}`);
						}
					} catch (err) {
						document.querySelector('tbody').innerHTML = `<tr><td colspan="6" class="text-center text-danger">Error loading teachers.</td></tr>`;
						document.querySelector('.tbinfos').innerText = "Error loading teachers";
						console.error(err);
					}
				}

				await loadTeachers();

  }


  // teachers list end





// teachers allocation start


export async function thalw(){
  const module2 = await import('./teacherallocation.js');
  const { thalvar, listalteacher } = module2;
	gowindow('Teacher Allocation');
  let x = document.querySelector(".hk-pg-wrapper").innerHTML;
  feather.replace();
  document.querySelector(".hk-pg-wrapper").innerHTML = thalvar;
  document.querySelector(".bchome").addEventListener('click', function(){
    homew();
    sessionStorage.clear()
  });
  try{
    const snapshot = await get(ref(db,"Subjects List"));
    const snapshot3 = await get(ref(db,"Teachers List"));
    if(snapshot.exists()){
      let sg2 = document.querySelector("a.nav-link.active").dataset.gradeKey;
      const all = snapshot.val();
      const allo = Object.keys(all[sg2]).map(key => ({
        key: key,
        sunmt: all[sg2][key]['sunm'],
        sust: all[sg2][key]['sus']
      }));
      try{
        const snapshot2 = await get(ref(db,"Classes"));
        if(snapshot2.exists()){
          const all2 = snapshot2.val();
          const all2o = Object.keys(all2[sg2]).map(key => ({
            class: key,
            camt: all2[sg2][key]
          }));
          document.querySelector(".cgsave").addEventListener('click', async function(){
          
            let cljs ={};
            document.querySelectorAll("table thead th:not(:first-child)").forEach((headerObj,x) => {
              // 2. Use the built-in cellIndex to know exactly which column we are in
              const colIndex = headerObj.cellIndex; 
              //alert(JSON.stringify(all2o[x]));
              const columnCells = document.querySelectorAll(`table tbody tr td:nth-child(${colIndex + 1})`);
              //const thclassalloc = {'G9':'{classa}'};
              // 4. Loop down the targeted column cells using unique variable names (cellObj, y)
              let subjs = {};
              columnCells.forEach((cellObj, y) => {
                //const row = cellObj.closest('tr');
                //const rowStartCell = row.querySelector('td:first-child, th:first-child');
                //const rowStartKey = rowStartCell ? rowStartCell.innerText.trim() : '';
                //const thclassalloc2 = [{'Grade':'9','classes':[{'class':'A','classamt':'50','classsubjlist':[{'subnm':'math','subcode':'001','subth':'xyz'}]}]},{'grade':'10'}];
                var sz = allo[y]['sunmt'];
                var szc = allo[y]['key'];
                var cthnm = cellObj.querySelector('div').getAttribute('data-name');
                var cthky = cellObj.querySelector('div').getAttribute('data-key');
                var cthid = cellObj.querySelector('div').getAttribute('data-id');
                var sut = {'fnm':cthnm,'teid':cthky,'uname':cthid};
                var r1 = {'sunm':sz,'suth':sut};
                subjs[szc]=r1;
              });
              var clm = all2o[x]['class']; 
              if (!cljs[clm]) {
                cljs[clm] = {};
              }
              cljs[clm]['camt'] = all2o[x]['camt'];
              cljs[clm]['subjectlist'] = subjs;
              console.log(subjs);
              console.log("Finished column for: " + headerObj.innerText);
            });
              console.log(cljs);
              let sg3 = document.querySelector("a.nav-link.active").dataset.gradeKey;
              let updates = {};
	            updates["Teachers Subject/"+sg3+"/"] = cljs;
	            await update(ref(db), updates);
              let snapshot5 = await get(ref(db, "Teachers Subject/" + sg3));
              if (snapshot5.exists()) {
                let all2 = snapshot5.val();
                sessionStorage.setItem(sg3, JSON.stringify(all2));
                populateTableWithTeacherData(all2);
              }
              showToast("Saved");


          });
          thalltable(all,all2);
          setupTabSwitching2(all,all2);
        } else { showToast("No Classes found");}
      } catch(error){showToast(error.message);}
    } else { showToast("No subjects found");}
    if(snapshot3.exists()){listalteacher(snapshot3.val());}
  }catch (error){showToast(error.message);}
}

async function thalltable(all,all2){
  const module2 = await import('./teacherallocation.js');
  document.querySelector("table tbody").innerHTML = "";
  document.querySelector("table thead").innerHTML = '<center class="p-2">No students found!</center>';
  const { thalvar, clickteacher } = module2;
  let sg = document.querySelector("a.nav-link.active").dataset.gradeKey;
  let ttex =`<tr><th>Subjects/classes</th>`;
          Object.keys(all2[sg]).forEach(key3 => {
            ttex +=`<th>${key3}</th>`;
          });
          document.querySelector("table thead").innerHTML = ttex+`</tr>`;
            document.querySelector("table tbody").innerHTML ='';
          Object.keys(all[sg]).forEach(key => {
          ttex ='';
            ttex +=`<tr><td data-id="${key}">${all[sg][key]['sunm']}(${key})</td>`;
            Object.keys(all2[sg]).forEach(key2 => {
              ttex +=`<td><div class="d-inline border border-dashed p-1 px-5 border-hover rounded-2 contact-popover-trigger">+Assign</div></td>`;
            });
            document.querySelector("table tbody").innerHTML +=ttex+`</tr>`;
          });
          clickteacher();
          await assignteacher(sg);
}

function setupTabSwitching2(all,all2) {
  const tabLinks = document.querySelectorAll('.nav-line .nav-link');
    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-grade-key').substring(1);
            const targetPane = document.getElementById(targetId);
            document.getElementsByClassName('cgshow')[0].innerText = document.querySelector("ul li.nav-item .nav-link.active").innerText;
            thalltable(all,all2);
            // Activate the target pane
            if (targetPane) {
                //targetPane.classList.add('show', 'active');
            }
        });
    });
}

// 1. Move the table DOM logic into a reusable helper function
function populateTableWithTeacherData(all2) {
  document.querySelectorAll("table thead th:not(:first-child)").forEach((headerObj, x) => {
    const colIndex = headerObj.cellIndex;
    const columnCells = document.querySelectorAll(`table tbody tr td:nth-child(${colIndex + 1})`);
    
    if (all2[headerObj.innerText]) {
      columnCells.forEach((cellObj, y) => {
        if (all2[headerObj.innerText]['subjectlist']) {
          const row = cellObj.closest('tr');
          const rowStartCell = row.querySelector('td:first-child, th:first-child');
          
          if (rowStartCell && all2[headerObj.innerText]['subjectlist'][rowStartCell.getAttribute('data-id')]) {
            if (all2[headerObj.innerText]['subjectlist'][rowStartCell.getAttribute('data-id')]['suth']) {
              var c = all2[headerObj.innerText]['subjectlist'][rowStartCell.getAttribute('data-id')]['suth'];
              cellObj.innerHTML = `<td><div data-id="${c.teid}" data-key="${c.uname}" data-name="${c.fnm}" class="d-inline border border-dashed p-1 px-5 border-hover rounded-2 contact-popover-trigger">${c.fnm.split(':').join(' ')}</div></td>`;
            }
          }
        }
      });
    }
  });
}

// 2. Your streamlined async function
async function assignteacher(sg) {
  try {
    // Check if the data is already in sessionStorage
    let cachedData = sessionStorage.getItem(sg);
    if (cachedData) {
      console.log("Loading from cache...");
      let all2 = JSON.parse(cachedData);
      
      populateTableWithTeacherData(all2); // <-- RUN THE TABLE LOGIC FOR CACHED DATA
      return all2; 
    }

    // If not cached, fetch it from Firebase
    let snapshot4 = await get(ref(db, "Teachers Subject/" + sg));
    if (snapshot4.exists()) {
      let all2 = snapshot4.val();
      sessionStorage.setItem(sg, JSON.stringify(all2));
      
      populateTableWithTeacherData(all2); // <-- RUN THE TABLE LOGIC FOR FRESH DATA
      return all2;
    }
  } catch (error) {
    alert(error.message);
  }
}
// teachers allocation end


// subject registration start


async function subreg(){
	gowindow('Subject Registration');
  let x = document.querySelector(".hk-pg-wrapper").innerHTML;
  feather.replace();
  document.querySelector(".hk-pg-wrapper").innerHTML = sureg;
  document.querySelector(".bchome").addEventListener('click', function(){
    homew();
  });

  const tabContainer = document.querySelector('.mglist');

// Listen for Bootstrap's built-in tab change event
  tabContainer.addEventListener('shown.bs.tab', function (event){
    const newActiveHref = event.target.getAttribute('href').replace('.html', '');
    tabop (newActiveHref);
  });
  const activeHref = document.querySelector('.mglist .nav-link.active').getAttribute('href').replace('.html', '');
  await tabop(activeHref);
 
  
  document.querySelectorAll("form")[1].addEventListener("submit", async function (event) {
    event.preventDefault();
    event.stopImmediatePropagation();

    const form = event.currentTarget;
    let formcontrols   = document.getElementsByClassName('form-control');
    let formselections = document.getElementsByClassName('form-select')[0].value;
    let subjectinfo = {
      sunm: formcontrols[1].value,
	    sus: "a"
    }
    const targetPath = 'Subjects List/' + formselections + '/' + formcontrols[2].value;
    const pathRef = ref(db, targetPath);
    try {
      const snapshot = await get(pathRef);
      if (snapshot.exists()) {
        showToast('Subject Code already exist please check!');
      } else {
        let updates = {};
	      updates['Subjects List/' + formselections + '/' + formcontrols[2].value] = subjectinfo;
	      await update(ref(db), updates);
        showToast('Completed');
        form.reset();
      }
    } catch (error) {
      showToast(error.message);
    }

  });
}






export async function tabop(Active) {
  try {
    const snapshot3 = await get(ref(db, 'Subjects List/'));
    if (snapshot3.exists()) {
      let subjectslist = snapshot3.val();
      if(subjectslist[Active]){
        document.getElementsByTagName("tbody")[0].innerHTML ='';
        Object.keys(subjectslist[Active]).forEach( id =>{
          document.getElementsByTagName("tbody")[0].innerHTML +=`
          <tr>
            <td>${subjectslist[Active][id]['sunm']}</td>
            <td>${id}</td>
            <td>${subjectslist[Active][id]['sus']=="a"?'Active':'Inactive'}</td>
          </tr>`;
        });
      } else {
        document.getElementsByTagName("tbody")[0].innerHTML =`<tr><td colspan="3">No registered subject in this class exist</td></tr>`;
      }
    } else {
      document.getElementsByTagName("tbody")[0].innerHTML =`<tr><td colspan="3">No registered subject in this class exist</td></tr>`;
    }
  } catch (error) {
      document.getElementsByTagName("tbody")[0].innerHTML =`<tr><td colspan="3">${error.message}</td></tr>`;
      showToast(error.message);
  }
  return;
  }





// subject registration end


  // register department start
  function dprgw() {
			gowindow('Department Registration');
    let x = document.querySelector(".hk-pg-wrapper").innerHTML;
    document.querySelector(".hk-pg-wrapper").innerHTML = rdpvar;
    //setting the html
    document.querySelector(".bchome").addEventListener('click', function(){
      homew();
    });
  }

  // register department end















 

  
