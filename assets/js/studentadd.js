import { gowindow } from "./sidebar.js";
import { techvar } from "./teacheradd.js";
import { homew } from "./main.js";
export const stregval = `
			<div class="container-xxl streg">
				<!-- Page Header -->
				<div class="hk-pg-header pg-header-wth-tab pt-7">
					<div class="d-flex">
						<div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
						<div class="d-flex flex-wrap justify-content-between flex-1">
							<div class="mb-lg-0 mb-2 me-8">
								<h1 class="pg-title"><i class="ri-contacts-fill me-1"></i>Student Registration</h1>
								<p>Register new students here..</p>
							</div>
						</div>
					</div>
				</div>
				<!-- /Page Header -->

				
				<!-- Page Body -->
				<div class="row hk-pg-body">
				  <!-- /Page Body -->	
					<div class="col-xl-12">
						<div class="card">
							<div class="card-header">
								<h6 class="card-title">Student Registration Form</h6>
							</div>
							<div class="card-body">
								<form>
									<div class="row">
										<div class="col-md-12  text-center align-items-center justify-content-between">
											<div id="dropzone1" class="newimage d-inline-block rounded-3 align-items-center p-3" style="width: 150px; height: 150px; border: 1px dashed #ccc; border-radius: 8px; padding: 10px; text-align: center; cursor: pointer;">
											  <i class="ri-image-add-fill me-1 text-primary fs-1"></i>
											  <label for="imageUpload" class="form-label d-block">Add image here...</label>
										  </div>
                      <input type="file" id="imageUpload" class="d-none" accept="image/*" />
											<div type="text" class="bUpload d-none"></div>
										</div>
										<div class="text-primary border-bottom border-primary mb-3 p-2">Basics</div>
										<div class="col-md-4 mb-1">
											<label for="student_fname" class="form-label">First Name</label>
											<input type="text" class="form-control" id="student_fname" placeholder="Enter first name" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_mname" class="form-label">Middle Name</label>
											<input type="text" class="form-control" id="student_mname" placeholder="Enter middle name" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_lname" class="form-label">Last Name</label>
											<input type="text" class="form-control" id="student_lname" placeholder="Enter last name" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_sex" class="form-label">Sex</label>
											<select class="form-select" id="student_sex" required>
												<option value="">Select</option>
												<option value="male">Male</option>
												<option value="female">Female</option>
												<!-- Add more classes as needed -->
											</select>
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_grade" class="form-label">Grade</label>
											<select class="form-select" id="student_grade" required>
												<option value="">Select</option>
												<option value="G9">Grade 9</option>
												<option value="G10">Grade 10</option>
												<option value="G11NS">Grade 11 Natural Science</option>
												<option value="G11SS">Grade 11 Social Science</option>
												<option value="G12NS">Grade 12 Natural Science</option>
												<option value="G12SS">Grade 12 Social Science</option>
												<!-- Add more classes as needed -->
											</select>
										</div>
										<div class="col-md-4 mb-1">
											<label for="batch_year" class="form-label">Batch Year (20XX)</label>
											<input type="number" class="form-control" id="batch_year" placeholder="Eg. 2018 or 2019 or 2020..." required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_phone" class="form-label">Phone Number</label>
											<input type="tel" class="form-control" id="student_phone" placeholder="Enter phone number" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_email" class="form-label">Email Address</label>
											<input type="email" class="form-control" id="student_email" placeholder="Enter email address">
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Identifiers</div>
										<div class="col-md-4 mb-1">
											<label for="birth_date" class="form-label">Birth Date</label>
											<input type="date" class="form-control" id="birth_date" placeholder="Enter birth date">
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_age" class="form-label">Age</label>
											<input type="number" class="form-control" id="student_age" placeholder="Enter age">
										</div>
										<div class="col-md-4 mb-1">
											<label for="birth_place" class="form-label">Birth Place</label>
											<input type="text" class="form-control" id="birth_place" placeholder="Enter birth place">
										</div>
										<div class="col-md-4 mb-1">
											<label for="living_address" class="form-label">Current Living Address</label>
											<input type="text" class="form-control" id="living_address" placeholder="Enter living address">
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_nation" class="form-label">Nationality</label>
											<select class="form-select" id="student_nation">
												<option value="">Select</option>
												<option value="Ethiopia">Ethiopian</option>
												<option value="Other">Non-Ethiopian</option>
												<!-- Add more classes as needed -->
											</select>
										</div>
										<div class="col-md-4 mb-1">
											<label for="student_disability" class="form-label">Disability</label>
											<select class="form-select" id="student_class">
												<option value="">Select</option>
												<option value="yes">yes</option>
												<option value="no">no</option>
												<!-- Add more classes as needed -->
											</select>
										</div>
										<div class="col-md-12 mb-3">
											<label for="disability_desc" class="form-label">If there is any form of disability explain here</label>
											<textarea class="form-control" id="disability_desc" rows="3" placeholder="If there is any form of disability explain and identify the disability type here!"></textarea>
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Parent Informations</div>
										<div class="col-md-4 mb-1">
											<label for="father_name" class="form-label">Father's Full Name</label>
											<input type="text" class="form-control" id="father_name" placeholder="Enter father's full name">
										</div>
										<div class="col-md-4 mb-1">
											<label for="father_phone" class="form-label">Father's Phone Number</label>
											<input type="tel" class="form-control" id="father_phone" placeholder="Enter father's phone number">
										</div>
										<div class="col-md-4 mb-1">
											<label for="father_address" class="form-label">Father's Living Adress</label>
											<input type="text" class="form-control" id="father_address" placeholder="Enter father's address">
										</div>
										<div class="col-md-4 mb-1">
											<label for="father_occ" class="form-label">Father's Occupation/livelihood</label>
											<input type="tel" class="form-control" id="father_occ" placeholder="Enter father's occupation">
										</div>
										<div></div>
										<div class="col-md-4 mb-3">
											<label for="mother_name" class="form-label">Mother's Full Name</label>
											<input type="text" class="form-control" id="mother_name" placeholder="Enter mother's full name">
										</div>
										<div class="col-md-4 mb-1">
											<label for="mother_phone" class="form-label">Mother's Phone Number</label>
											<input type="tel" class="form-control" id="mother_phone" placeholder="Enter mother's phone number">
										</div>
										<div class="col-md-4 mb-1">
											<label for="mother_address" class="form-label">Mother's Living Address</label>
											<input type="text" class="form-control" id="mother_address" placeholder="Enter mother's address">
										</div>
										<div class="col-md-4 mb-1">
											<label for="mother_occ" class="form-label">Mother's Occupation/livelihood</label>
											<input type="text" class="form-control" id="mother_occ" placeholder="Enter mother's occupation">
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Emergency Times Information</div>
										<div class="col-md-4 mb-1">
											<label for="emergency_name" class="form-label">Full Name</label>
											<input type="text" class="form-control" id="emergency_name" placeholder="Enter full name">
										</div>
										<div class="col-md-4 mb-1">
											<label for="emergency_relation" class="form-label">Relation</label>
											<input type="text" class="form-control" id="emergency_relation" placeholder="Enter relation">
										</div>
										<div class="col-md-4 mb-1">
											<label for="emergency_phone" class="form-label">Phone Number</label>
											<input type="tel" class="form-control" id="emergency_phone" placeholder="Enter phone number">
										</div>
										<div class="col-md-4 mb-1">
											<label for="emergency_address" class="form-label">Living Address</label>
											<input type="text" class="form-control" id="emergency_address" placeholder="Enter address">
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Additional Information</div>
										<div class="col-md-12 mb-3">
											<label for="student_address" class="form-label">Description About the Student</label>
											<textarea class="form-control" id="student_address" rows="3" placeholder="Enter a description about the student here..."></textarea>
										</div>
									</div>
									<button type="submit" class="btn btn-primary regnow">Register Student</button>
								</form>
								<div class="d-none" id="radial_chart_5"></div>
								<div class="stinfo d-none">
									<div class="d-flex justify-content-around">
										<div class="align-items-center fs-5 text-primary">Student created successfully! </div>
										<button type="submit" class="btn-sm btn-primary regnew p-2">Register Another Student</button>
									</div><hr>
									
								  <div>
										<div class="d-flex justify-content-center m-2" >
											<div class="avatar avatar-rounded avatar-xxxl">
												<img class="avatar-img p-2 stimg" src="assets/img/no-avatar_male.jpg" style="min-width:130px; min-height:130px; max-height:160px; max-width:160px; object-fit:cover;">
											</div>
										</div>
										<div id="ishow">
                    </div>
                  </div>
									<div class="d-flex justify-content-center align-items-center pt-3">
									  <div class="id-card">
                      <!-- Header -->
                      <div class="id-header">
                        <img src="assets/img/hz_logo_md.png" alt="School Logo">
                        <b>Hayranzi Secondary & Preparatory School</b>
                      </div>

                      <!-- Body -->
                      <div class="id-body">
                        <img class="stimg" src="assets/img/no-avatar_male.jpg" alt="Student Photo">
                        <div class="id-info idin">
                        </div>
                      </div>
                      <!-- Footer -->
                      <div class="id-footer">
                      </div>
                    </div>
                  </div>
								</div>
							</div>
						</div>
					</div>
				</div>	
			
			  <!-- Page Footer -->
			  <div class="hk-footer">
				  <footer class="container-xxl footer">
					  <div class="row">
						  <div class="col-xl-8">
							  <p class="footer-text"><span class="copy-text">Hayranzi © 2025 All rights reserved.</span> <a href="#" class="" target="_blank">Privacy Policy</a><span class="footer-link-sep">|</span><a href="#" class="" target="_blank">T&C</a><span class="footer-link-sep">|</span><a href="#" class="" target="_blank">System Status</a></p>
						  </div>
						  <!--div class="col-xl-4"><a href="#" class="footer-extr-link link-default"><span class="feather-icon"><i data-feather="external-link"></i></span><u>Send feedback to our help forum</u></a></div-->
					  </div>
				  </footer>
        </div>
        <!-- / Page Footer -->
      </div>
		  `;
function compressimgurl(id,imgclass,txtclass,imgdrop) {
  var imageUrl = '';
  var fileInput = document.getElementById(id);
  var imgSizeKB = '';
  if (fileInput.value.length > 0) {
    const file = fileInput.files[0];
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image.");
      return;
    }
    if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = function(event) {
              const img = new Image();
              img.src = event.target.result;
              img.onload = function() {
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");
                const MAX_WIDTH = 800;
                const MAX_HEIGHT = 800;
                let width = img.width;
                let height = img.height;
                // Scale down while maintaining aspect ratio
                if (width > height) {
                  if (width > MAX_WIDTH) {
                    height *= MAX_WIDTH / width;
                    width = MAX_WIDTH;
                  }
                } else {
                  if (height > MAX_HEIGHT) {
                    width *= MAX_HEIGHT / height;
                    height = MAX_HEIGHT;
                  }
                }
                canvas.width = width;
                canvas.height = height;
                ctx.drawImage(img, 0, 0, width, height);
                // Convert to Blob (JPEG with 80% quality)
                canvas.toBlob(function(blob) {
                  const compressedFile = new File([blob], 'fileImage' + '.jpeg', { type: "image/jpeg" });
                  const dataTransfer = new DataTransfer();
                  dataTransfer.items.add(compressedFile);
                  fileInput.files = dataTransfer.files;
                  imgSizeKB = (((compressedFile.size) / 1024).toFixed(2));
                  imageUrl = URL.createObjectURL(compressedFile); 
                  //alert('Image size: ' + imgSizeKB + ' KB');
                  // Convert the compressed file to base64
                  const reader2 = new FileReader();
                  reader2.readAsDataURL(compressedFile);
                  reader2.onloadend = function() {
                    const compressedBase64 = reader2.result;
                    // //alert((compressedBase64.length)/ 1024 + " KB");
                    document.querySelector(`.${txtclass}`).innerText = compressedBase64;
                  };
                  document.getElementsByClassName(imgclass)[0].innerHTML =`<img class="${imgdrop}" src="${imageUrl}" alt="Customer Image">`;
                }, "image/jpeg", 0.8);
              };
            };
    }
  }
}

export function strmfun(y){
    let x = document.querySelector(".hk-pg-wrapper").innerHTML;
    if(y==1){
		  gowindow('Register Student');
			document.querySelector(".hk-pg-wrapper").innerHTML = stregval;
      document.querySelector(".regnew").addEventListener("click",function(){
        document.querySelector(".stinfo").classList.add("d-none");
        document.querySelectorAll("form")[1].classList.remove('d-none');
      });
		} else if (y==2){
			gowindow('Register Teacher');
      document.querySelector(".hk-pg-wrapper").innerHTML = techvar;
      document.querySelector(".regnew").addEventListener("click",function(){
	      document.querySelector(".teinfo").classList.add("d-none");
	      document.querySelectorAll("form")[1].classList.remove('d-none');
      });
		}
    document.querySelector(".bchome").addEventListener('click', function(){
			homew();
    });
    document.getElementById('dropzone1').addEventListener('click', function() {
      document.getElementById('imageUpload').click();
    });
    document.getElementById('imageUpload').addEventListener('change', function(event) {
      compressimgurl("imageUpload",'newimage','bUpload','image-drop1');
			alert(13);
    });
}


export var options3 = {
	series: [0],
	chart: {
		height: 350,
		type: 'radialBar',
		toolbar: {
			show: true
		},
		animations: {
			enabled: true,
			speed: 120,
			dynamicAnimation: { enabled: true, speed: 120 }
		}
	},
	plotOptions: {
		radialBar: {
			startAngle: -135,
			endAngle: 225,
			hollow: {
				margin: 0,
				size: '70%',
				background: '#fff',
				image: undefined,
				imageOffsetX: 0,
				imageOffsetY: 0,
				position: 'front',
				dropShadow: {
					enabled: true,
					top: 3,
					left: 0,
					blur: 4,
					opacity: 0.24
				}
			},
			track: {
				background: '#fff',
				strokeWidth: '67%',
				margin: 0, // margin is in pixels
				dropShadow: {
					enabled: true,
					top: -3,
					left: 0,
					blur: 4,
					opacity: 0.35
				}
			},

			dataLabels: {
				show: true,
				name: {
					offsetY: -10,
					show: true,
					color: '#888',
					fontSize: '17px'
				},
				value: {
					formatter: function(val) {
						return val + "%";
					},
					color: '#111',
					fontSize: '36px',
					show: true,
				}
			}
		}
	},
	fill: {
		type: 'gradient',
		gradient: {
			shade: 'dark',
			type: 'horizontal',
			shadeIntensity: 0.5,
			gradientToColors: ['#ABE5A1'],
			inverseColors: true,
			opacityFrom: 1,
			opacityTo: 1,
			stops: [0, 100]
		}
	},
	stroke: {
		lineCap: 'round'
	},
	labels: ['Creating Student'],
	colors: ['#1ab7ea', '#0084ff', '#39539E', '#0077B5'],
	
};


export function ishowu(ar){
	const arr = JSON.parse(ar);
	const ishow = document.querySelector("#ishow");  					
	document.querySelector(".stimg").src=arr.img? arr.img : 'assets/img/no-avatar_male.jpg';
  ishow.innerHTML =`<div class="text-primary border-bottom border-primary mb-3 p-2">Basics</div>`;
	var u1 =arr.fnm? `<b>Name: </b>${arr.fnm.split(":").join(" ")}`:"";
  ishow.innerHTML +=u1;
	var u2 =arr.sid? `<b>ID: </b>${arr.sid}`:"";
  ishow.innerHTML +='<br>'+u2;
	var u3 =arr.sex? `<b>Sex: </b>${arr.sex}`:"";
  ishow.innerHTML +='<br>'+u3;
	var u4 =arr.pno? `<br><b>Phone: </b>${arr.pno}`:"";
  ishow.innerHTML +=u4;
	var u5 =arr.gr? `<br><b>Grade: </b>${arr.gr}`:"";
	ishow.innerHTML +=u5;
	var u6 =arr.bh? `<br><b>Batch year: </b>${arr.bh}`:"";
	ishow.innerHTML +=u6;
	ishow.innerHTML +=`<div class="<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Identifiers</div>`;
	var u7 =arr.age? `<br><b>Age: </b>${arr.age}`:"<br><b>Age: </b> --";
	ishow.innerHTML +=u7;
	ishow.innerHTML +=arr.bdt? `<br><b>Birth Date: </b>${arr.bdt}`:"";
	ishow.innerHTML +=arr.eml? `<br><b>Email: </b>${arr.eml}`:"";
	ishow.innerHTML +=arr.adr? `<br><b>Current Living Address: </b>${arr.adr}`:"";
	ishow.innerHTML +=arr.bpl? `<br><b>Birth Place: </b>${arr.bpl}`:"";
	ishow.innerHTML +=arr.nat? `<br><b>Nationality: </b>${arr.nat}`:"";
	ishow.innerHTML +=arr.dis? `<br><b>Disability: </b>${arr.dis}`:"";
	ishow.innerHTML +=arr.dde? `<br><b>Disability Explanation: </b>${arr.dde}`:"";
	ishow.innerHTML +=`<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Parent Informations</div>`;
	ishow.innerHTML +=arr.fanm? `<br><b>Father's Full Name: </b>${arr.fanm}`:"";
	ishow.innerHTML +=arr.fapno? `<br><b>Father's Phone: </b>${arr.fapno}`:"";
	ishow.innerHTML +=arr.faadr? `<br><b>Father's Living Address: </b>${arr.faadr}`:"";
	ishow.innerHTML +=arr.focc? `<br><b>Father's Occupation: </b>${arr.focc}`:"";
	ishow.innerHTML +=arr.monm? `<br><b>Mother's Full Name: </b>${arr.monm}`:"";
	ishow.innerHTML +=arr.mopno? `<br><b>Mother's Phone: </b>${arr.mopno}`:"";
	ishow.innerHTML +=arr.moadr? `<br><b>Mother's Living Address: </b>${arr.moadr}`:"";
	ishow.innerHTML +=arr.mocc? `<br><b>Mother's Occupation: </b>${arr.mocc}`:"";
	ishow.innerHTML +=`<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Emergency Times Information</div>`;
	ishow.innerHTML +=arr.enm? `<br><b>Full Name: </b>${arr.enm}`:"";
	ishow.innerHTML +=arr.ern? `<br><b>Relation: </b>${arr.ern}`:"";
	ishow.innerHTML +=arr.epno? `<br><b>Phone: </b>${arr.epno}`:"";
	ishow.innerHTML +=arr.eadr? `<br><b>Living Address: </b>${arr.eadr}`:"";
	ishow.innerHTML +=`<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Additional Information</div>`;
	ishow.innerHTML +=arr.stdes? `<br><b>Description about the student: </b>${arr.stdes}`:"";
	var emName = arr.enm? arr.enm : '';
	var emPhone = arr.epno? arr.epno : '';
	var emAddress = arr.eadr? arr.eadr : '';
	var emRelation = arr.ern? arr.ern : '';
	document.querySelectorAll(".stimg")[1].src=arr.img? arr.img : 'assets/img/no-avatar_male.jpg';
	document.querySelector(".idin").innerHTML=u1+"<br>"+u7+" &nbsp; | &nbsp; "+u3+"<br>"+u4+"<br>"+u5+" &nbsp; | &nbsp; "+u2+"<br><b>Emergency:</b><br>Name: "+emName+" | Relation: "+emRelation+"<br>Phone: "+emPhone+" | Address: "+emAddress;
	document.querySelector(".id-footer").innerHTML=`ID Reg: ${new Date().toLocaleDateString('en-GB')} GC. &nbsp; Exp: &nbsp; ${new Date(new Date().setFullYear(new Date().getFullYear()+1)).toLocaleDateString('en-GB')} GC.`;
}

export function stformread(x){
  let formcontrols   = document.getElementsByClassName('form-control');
  let formselections = document.getElementsByClassName('form-select');
	if(x=='studentBasic'){
    let studentBasic = {
      fnm: formcontrols[1]?.value.trim()+':'+formcontrols[2]?.value.trim()+':'+formcontrols[3]?.value.trim(),
      sex: formselections[0]?.value.trim(),
      gr: formselections[1]?.value.trim(),
      pno: formcontrols[5]?.value.trim(),
      eml: formcontrols[6]?.value.trim(),
		  sec: "unallocated",
	    ss: "a"
    }
    Object.keys(studentBasic).forEach(k => { if (!studentBasic[k]) delete studentBasic[k]; });
		return studentBasic;
  } else if (x=='studentforgrade'){
    let studentforgrade = {
      fnm: formcontrols[1]?.value.trim()+':'+formcontrols[2]?.value.trim()+':'+formcontrols[3]?.value.trim(),
      sex: formselections[0]?.value.trim(),
	  }
		return studentforgrade;
	} else if (x=='studentData'){
    let studentData = {
		  //cby: auth.currentUser?.email || 'unknown',
      bh: formcontrols[4]?.value.trim(),
      bdt: formcontrols[7]?.value.trim(),
      age: formcontrols[8]?.value.trim(),
      bpl: formcontrols[9]?.value.trim(),
      adr: formcontrols[10]?.value.trim(),
      nat: formselections[2]?.value.trim(),
      dis: formselections[3]?.value.trim(),
      dde: formcontrols[11]?.value.trim(),
      fanm: formcontrols[12]?.value.trim(),
      fapno: formcontrols[13]?.value.trim(),
      faadr: formcontrols[14]?.value.trim(),
      focc: formcontrols[15]?.value.trim(),
      monm: formcontrols[16]?.value.trim(),
      mopno: formcontrols[17]?.value.trim(),
      moadr: formcontrols[18]?.value.trim(),
      mocc: formcontrols[19]?.value.trim(),
      enm: formcontrols[20]?.value.trim(),
      ern: formcontrols[21]?.value.trim(),
      epno: formcontrols[22]?.value.trim(),
      eadr: formcontrols[23]?.value.trim(),
      stdes: formcontrols[24]?.value.trim(),
      img: document.querySelector('.bUpload').innerText
    };
    Object.keys(studentData).forEach(k => { if (!studentData[k]) delete studentData[k]; });
		return studentData;
	}
}