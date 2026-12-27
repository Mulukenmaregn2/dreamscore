export const stlvar= `
  <div class="container-xxl stlcont">
    <!-- Page Header -->
    <div class="hk-pg-header pg-header-wth-tab pt-7">
      <div class="d-flex">
		<div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
        <div class="d-flex flex-wrap justify-content-between flex-1">
          <div class="mb-lg-0 mb-2 me-8">
            <h1 class="pg-title"><i class="ri-contacts-fill me-1"></i>Students List</h1>
            <p>Get all students data here..</p>
          </div>
        </div>
      </div>
      <div class="fs-6 mt-1 text-primary">Batch</div>
      <ul class="mt-0 pb-1 nav nav-pills nav-icon nav-tabs border-bottom flex-nowrap overflow-auto yrs">
        <span class="text-primary infoyrs">Loading...</span>
      </ul>
    </div>
    <!-- /Page Header -->
    <!-- Page Body -->
    <div class="row hk-pg-body p-0">
      <!-- /Page Body -->	
      <div class="col-xl-12">
        <div class="card">
          <div class="card-header">
            <h6 class="card-title">Students List (<span class="text-primary fs-7 fw-medium tbinfos"></span>)</h6>
          </div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table id="studentsTable" class="table table-striped table-bordered w-100">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Student ID</th>
                    <th>Student Name and Photo</th>
                    <th>Phone & Email</th>
                    <th>Class and Allocation</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>	
  </div>

  





<div class="container-xxl stlcont2 d-none">
                <!-- Page Header -->
                <div class="hk-pg-header pg-header-wth-tab pt-7">
                    <div class="d-flex">
						<div class="bchome2 bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
                        <div class="d-flex flex-wrap justify-content-between flex-1">
                            <div class="mb-lg-0 mb-2 me-8">
                                <h1 class="pg-title"><i class="ri-contacts-fill me-1"></i>Student Profile</h1>
                                <p>Viewing student profile!</p>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- /Page Header -->

                
                <!-- Page Body -->
                <div class="row hk-pg-body p-0">
                  <!-- /Page Body -->	
                     <div class="col-xl-12">
                        <div class="card">
                            <div class="card-header">
                                <h6 class="card-title stptitle">Student</h6>
                                <div class="flex-row">
                                  <button type="button" class="btn btn-primary btn-sm">Edit</button>
                                </div>
                            </div>
                            <div class="stvbody card-body p-0">
                                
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
                    </div>
                </footer>
            </div>
      <!-- / Page Footer -->
      `;
export function showstprof(a,b,c,d){
  d.innerText = `${"Student ID: "+a.sid||"Student"}`
  c.innerHTML += `
										<div class="col-md-12 d-flex align-items-center justify-content-start">
										  <div>
                        <img src="${b.img||"assets/img/no-avatar_male.jpg"}" style="width: 150px; height: 150px; border: 1px dashed #ccc; border-radius: 8px; padding: 10px; object-fit:cover;"/>
                      </div>
                      <div class="justify-content-start">
                        <div class="mb-3">
                          <span class="text-muted p-2 m-3 me-0 border border-rounded">Name: </span>
                          <span class="text-muted p-2 m-3 ms-1 border border-rounded">${a.fnm.split(':').join(' ')||"--"}</span>
                        </div>
                        <div class="mb-3">
                          <span class="text-muted p-2 m-3 me-0 border border-rounded">ID: </span>
                          <span class="text-muted p-2 m-3 ms-1 border border-rounded">${a.sid||"--"}</span>
                        </div>
                        <div>
                          <span class="text-muted p-2 m-3 me-0 border border-rounded">Grade: </span>
                          <span class="text-muted p-2 m-3 ms-1 border border-rounded">${a.gr||"--"}</span>
                        </div>
                      </div>
										</div>
										<div class="text-primary border-bottom border-primary mb-3 p-2">Basics</div>
										<div class="col-12 mb-1">
											<div class="text-dark m-1 me-2">Full Name: <span class="text-muted">${a.fnm.split(':').join(' ')||"--"}</span></div>
											<div class="text-dark m-1 me-2">Sex: <span class="text-muted">${a.sex||"--"}</span></div>
											<div class="text-dark m-1 me-2">Grade: <span class="text-muted">${a.gr||"--"}</span></div>
											<div class="text-dark m-1 me-2">Student ID: <span class="text-muted">${a.sid||"--"}</span></div>
											<div class="text-dark m-1 me-2">Batch Year (20XX): <span class="text-muted">${a.bh||"--"}</span></div>
											<div class="text-dark m-1 me-2">Phone Number: <span class="text-muted">${a.pno||"--"}</span></div>
											<div class="text-dark m-1 me-2">Email Address: <span class="text-muted">${a.eml||"--"}</span></div>
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Identifiers</div>
										<div class="col-12 mb-1">
											<div class="text-dark m-1 me-2">Birth Date: <span class="text-muted">${b.bdt||"--"}</span></div>
											<div class="text-dark m-1 me-2">Age: <span class="text-muted">${b.age||"--"}</span></div>
											<div class="text-dark m-1 me-2">Birth Place: <span class="text-muted">${b.bpl||"--"}</span></div>
											<div class="text-dark m-1 me-2">Current Living Address: <span class="text-muted">${b.adr||"--"}</span></div>
											<div class="text-dark m-1 me-2">Nationality: <span class="text-muted">${b.nat||"--"}</span></div>
											<div class="text-dark m-1 me-2">Disability: <span class="text-muted">${b.dis||"--"}</span></div>
											<div class="text-dark m-1 me-2">Disability Explanation: <span class="text-muted">${b.dde||"--"}</span></div>
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Parent Informations</div>
										<div class="col-12 mb-1">
											<div class="text-dark m-1 me-2">Father's Full Name: <span class="text-muted">${b.fanm||"--"}</span></div>
											<div class="text-dark m-1 me-2">Father's Phone Number: <span class="text-muted">${b.fapno||"--"}</span></div>
											<div class="text-dark m-1 me-2">Father's Living Adress: <span class="text-muted">${b.faadr||"--"}</span></div>
											<div class="text-dark m-1 me-2">Father's Occupation/livelihood: <span class="text-muted">${b.focc||"--"}</span></div>
											<div class="text-dark m-1 me-2">Mother's Full Name: <span class="text-muted">${b.monm||"--"}</span></div>
											<div class="text-dark m-1 me-2">Mother's Phone Number: <span class="text-muted">${b.mopno||"--"}</span></div>
											<div class="text-dark m-1 me-2">Mother's Living Address: <span class="text-muted">${b.moadr||"--"}</span></div>
											<div class="text-dark m-1 me-2">Mother's Occupation/livelihood: <span class="text-muted">${b.mocc||"--"}</span></div>
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Emergency Times Information</div>
										<div class="col-12 mb-1">
											<div class="text-dark m-1 me-2">Full Name: <span class="text-muted">${b.enm||"--"}</span></div>
											<div class="text-dark m-1 me-2">Relation: <span class="text-muted">${b.ern||"--"}</span></div>
											<div class="text-dark m-1 me-2">Phone Number: <span class="text-muted">${b.epno||"--"}</span></div>
											<div class="text-dark m-1 me-2">Living Address: <span class="text-muted">${b.eadr||"--"}</span></div>
										</div>
										<div class="text-primary mt-2 border-bottom border-primary mb-3 p-2">Additional Information</div>
										<div class="col-12 mb-1">
											<div class="text-dark m-1 me-2">Description About the Student: <span class="text-muted">${b.stdes||"--"}</span></div>
										</div>`;
}