export const techvar = `<div class="container-xxl">
				<!-- Page Header -->
				<div class="hk-pg-header pg-header-wth-tab pt-7">
					<div class="d-flex">
            <div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
						<div class="d-flex flex-wrap justify-content-between flex-1">
							<div class="mb-lg-0 mb-2 me-8">
								<h1 class="pg-title"><i class="ri-contacts-fill me-1"></i>Teacher Registration</h1>
								<p>Register new teachers here..</p>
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
								<h6 class="card-title">Teacher Registration Form</h6>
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
											<label for="t_fname" class="form-label">First Name</label>
											<input type="text" class="form-control" id="t_fname" placeholder="Enter first name" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="t_mname" class="form-label">Middle Name</label>
											<input type="text" class="form-control" id="t_mname" placeholder="Enter middle name" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="t_lname" class="form-label">Last Name</label>
											<input type="text" class="form-control" id="t_lname" placeholder="Enter last name" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="t_phone" class="form-label">Phone Number</label>
											<input type="tel" class="form-control" id="t_phone" placeholder="Enter phone number" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="t_email" class="form-label">Email Address</label>
											<input type="email" class="form-control" id="t_email" placeholder="Enter email address" required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="field" class="form-label">Field of Study</label>
											<input type="text" class="form-control" id="field" placeholder="Math, Physics, chemistry..." required>
										</div>
										<div class="col-md-4 mb-1">
											<label for="t_sex" class="form-label">Sex</label>
											<select class="form-select" id="t_sex" required>
												<option value="">Select</option>
												<option value="male">Male</option>
												<option value="female">Female</option>
												<!-- Add more classes as needed -->
											</select>
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Identifiers</div>
										<div class="col-md-4 mb-1">
											<label for="t_edu" class="form-label">Level of Education</label>
											<select class="form-select" id="t_edu">
												<option value="">Select</option>
												<option value="Diploma">Diploma</option>
												<option value="Degree">Degree</option>
												<option value="Masters">Masters</option>
												<option value="PHD">PHD</option>
												<!-- Add more classes as needed -->
											</select>
										</div>
										<div class="col-md-4 mb-1">
											<label for="expriance" class="form-label">Years of Expriance(0,1,2,...)</label>
											<input type="number" class="form-control" id="expriance" placeholder="Enter years of expriance">
										</div>
										<div class="col-md-4 mb-1">
											<label for="deptnow" class="form-label">Year of Graduation</label>
											<input type="date" class="form-control" id="deptnow" placeholder="Enter year of graduation">
										</div>
										<div class="col-md-4 mb-1">
											<label for="t_age" class="form-label">Age</label>
											<input type="number" class="form-control" id="t_age" placeholder="Enter age">
										</div>
										<div class="col-md-4 mb-1">
											<label for="living_address" class="form-label">Current Living Address</label>
											<input type="text" class="form-control" id="living_address" placeholder="Enter living address">
										</div>
										<div class="col-md-4 mb-1">
											<label for="t_nation" class="form-label">Nationality</label>
											<select class="form-select" id="t_nation">
												<option value="">Select</option>
												<option value="Ethiopia">Ethiopian</option>
												<option value="Other">Non-Ethiopian</option>
												<!-- Add more classes as needed -->
											</select>
										</div>
										<div class="col-md-4 mb-1">
											<label for="t_disability" class="form-label">Disability</label>
											<select class="form-select" id="t_disability">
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
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Work Based Informations</div>
										<div class="col-md-4 mb-1">
											<label for="joindate" class="form-label">Date of Joining Hyranzi</label>
											<input type="date" class="form-control" id="joindate" placeholder="Enter joining date">
										</div>
										<div class="col-md-4 mb-1">
											<label for="salary" class="form-label">Gross Salery</label>
											<input type="number" class="form-control" id="salary" placeholder="Enter current salary">
										</div>
										<div class="col-md-4 mb-1">
											<label for="deptnow" class="form-label">Working Department Under</label>
											<input type="text" class="form-control" id="deptnow" placeholder="Enter department">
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
											<label for="more_desc" class="form-label">More Description About the Teacher</label>
											<textarea class="form-control" id="more_desc" rows="3" placeholder="Enter a description about the teacher here..."></textarea>
										</div>
									</div>
									<button type="submit" class="btn btn-primary regnow">Register Teacher</button>
								</form>
								<div class="d-none" id="radial_chart_5"></div>
								<div class="teinfo d-none">
									<div class="d-flex justify-content-around">
										<div class="align-items-center fs-5 text-primary">Teacher registered successfully! </div>
										<button type="submit" class="btn-sm btn-primary regnew p-2">Register Another Teacher</button>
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
                          <b>Name:</b> Muluken Maregn Hailu<br>
                          <b>Age:</b> 24 &nbsp; | &nbsp; <b>Sex:</b> Male<br>
                          <b>Phone:</b> 0916060610<br>
                          <b>Grade:</b> 9th B<br>
                          <b>Emergency:</b><br>
                          Name: Maregn Hailu | Relation: Father<br>
                          Phone: 0916060610 | Address: Kella
                        </div>
                      </div>
                      <!-- Footer -->
                      <div class="id-footer">
                        ID Reg: 01/01/2026 GC. &nbsp; Exp: &nbsp; 01/01/2027 GC.
                      </div>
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
						<!--div class="col-xl-4">
							<a href="#" class="footer-extr-link link-default"><span class="feather-icon"><i data-feather="external-link"></i></span><u>Send feedback to our help forum</u></a>
						</div-->
					</div>
				</footer>
      </div>`;

export function ishowu2(ar){
	const arr = JSON.parse(ar);
	const ishow = document.querySelector("#ishow");
	document.querySelector(".stimg").src=arr.image? arr.image : 'assets/img/no-avatar_male.jpg';
			ishow.innerHTML += `<div class="text-primary border-bottom border-primary mb-3 p-2">Basics</div>`;
	    ishow.innerHTML +=arr.fnm? `<b>Name: </b>${arr.fnm.split(":").join(" ")}`:"";
	    ishow.innerHTML +=arr.teid? `<b>ID: </b>${arr.teid}`:"";
	    ishow.innerHTML +=arr.sex? `<b>Sex: </b>${arr.sex}`:"";
	    ishow.innerHTML +=arr.fos? `<b>Field of Study: </b>${arr.fos}`:"";
	    ishow.innerHTML +=arr.pno? `<b>Phone: </b>${arr.pno}`:"";
			ishow.innerHTML += `<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Identifiers</div>`;
	    ishow.innerHTML +=arr.loe? `<b>Level of Education: </b>${arr.loe}`:"";
	    ishow.innerHTML +=arr.yoe? `<b>Years of Expriance: </b>${arr.yoe}`:"";
	    ishow.innerHTML +=arr.yog? `<b>Year of Graduation: </b>${arr.yog}`:"";
	    ishow.innerHTML +=arr.age? `<b>Age: </b>${arr.age}`:"";
	    ishow.innerHTML +=arr.eml? `<b>Email: </b>${arr.eml}`:"";
	    ishow.innerHTML +=arr.adr? `<b>Current Living Address: </b>${arr.adr}`:"";
	    ishow.innerHTML +=arr.nat? `<b>Nationality: </b>${arr.nat}`:"";
	    ishow.innerHTML +=arr.dis? `<b>Disability: </b>${arr.dis}`:"";
	    ishow.innerHTML +=arr.dde? `<b>Disability Explanation: </b>${arr.dde}`:"";
			ishow.innerHTML += `<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Work Based Informations</div>`;
	    ishow.innerHTML +=arr.djh? `<b>Date of Joining Hyranzi: </b>${arr.djh}`:"";
	    ishow.innerHTML +=arr.sry? `<b>Current Gross Salery: </b>${arr.sry}`:"";
	    ishow.innerHTML +=arr.wdu? `<b>Working Department Under: </b>${arr.wdu}`:"";
			ishow.innerHTML += `<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Emergency Times Information</div>`;
	    ishow.innerHTML +=arr.enm? `<b>Full Name: </b>${arr.enm}`:"";
	    ishow.innerHTML +=arr.ern? `<b>Relation: </b>${arr.ern}`:"";
	    ishow.innerHTML +=arr.epno? `<b>Phone: </b>${arr.epno}`:"";
	    ishow.innerHTML +=arr.eadr? `<b>Living Address: </b>${arr.eadr}`:"";
			ishow.innerHTML += `<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Additional Information</div>`;
	    ishow.innerHTML +=arr.mtdes? `<b>Description about the teacher: </b>${arr.mtdes}`:"";
		  var emName = arr.enm? arr.enm : '';
		  var emPhone = arr.epno? arr.epno : '';
		  var emAddress = arr.eadr? arr.eadr : '';
		  var emRelation = arr.ern? arr.ern : '';
			document.querySelectorAll(".stimg")[1].src=arr.image? arr.image : 'assets/img/no-avatar_male.jpg';
		  document.querySelector(".idin").innerHTML=arr.fnm? `<b>Name: </b>${arr.fnm.split(":").join(" ")}`:""+"<br>"+arr.age? `<b>Age: </b>${arr.age}`:""+" &nbsp; | &nbsp; "+arr.sex? `<b>Sex: </b>${arr.sex}`:""+"<br>"+arr.pno? `<b>Phone: </b>${arr.pno}`:""+"<br><b>Work:</b> Teaching"+"<br><b>Emergency:</b><br>Name: "+emName+" | Relation: "+emRelation+"<br>Phone: "+emPhone+" | Address: "+emAddress;
		  document.querySelector(".id-footer").innerHTML=`ID Reg: ${new Date().toLocaleDateString('en-GB')} GC. &nbsp; Exp: &nbsp; ${new Date(new Date().setFullYear(new Date().getFullYear()+1)).toLocaleDateString('en-GB')} GC.`;
}


