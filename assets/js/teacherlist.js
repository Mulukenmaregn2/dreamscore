export const thlvar = `
			<div class="container-xxl">
				<!-- Page Header -->
				<div class="hk-pg-header pg-header-wth-tab pt-7">
					<div class="d-flex">
            <div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
						<div class="d-flex flex-wrap justify-content-between flex-1">
							<div class="mb-lg-0 mb-2 me-8">
								<h1 class="pg-title"><i class="ri-contacts-fill me-1"></i>Teachers List</h1>
								<p>Get all teachers data here..</p>
								<span class="text-primary fs-7 fw-medium tbinfos"></span>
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
							<div class="card-body p-0">
								<div class="table-responsive">
									<table id="studentsTable" class="table table-striped table-bordered w-100">
										<thead>
											<tr>
												<th>#</th>
												<th>Teacher ID</th>
												<th>Teacher Name and Photo</th>
												<th>Phone & Email</th>
												<th>Field & Department</th>
												<th>Actions</th>
											</tr>
										</thead>
										<tbody>
											<tr>
												<td>1</td>
												<td>TEA001</td>
												<td>
													<div class="d-flex align-items-center">
														<div class="avatar avatar-rounded avatar-sm me-2">
															<img src="assets/img/no-avatar_male.jpg" alt="student" class="avatar-img">
														</div>
														<div>
															<span class="fw-medium">John Doe</span>
														</div>
													</div>
												</td>
												<td>
														<div class="d-flex flex-column">
														<span class="text-muted"><i class="ri ri-phone-line"></i> +251 912 345 678</span>
														<span class="text-muted"><i class="ri ri-mail-open-line"></i> example@gmail.com</span>
													</div>
												</td>
												<td>
														<div class="d-flex flex-column">
														<span class="text-muted"><i class="ri ri-building-2-line"></i> Field: Math</span>
														<span class="text-muted"><i class="ri ri-map-pin-2-line"></i> Dept: Science</span>
													</div>
												</td>
												<td>
													<div class="d-flex">
														<a href="teacher_profile.html" class="btn btn-icon btn-rounded btn-outline-primary me-1" title="View Profile"><span class="icon"><span class="feather-icon"><i data-feather="eye"></i></span></span></a>
														<a href="teacher_edit.html" class="btn btn-icon btn-rounded btn-outline-warning me-1" title="Edit Teacher"><span class="icon"><span class="feather-icon"><i data-feather="edit"></i></span></span></a>
														<a href="#" class="btn btn-icon btn-rounded btn-outline-danger" title="Delete Teacher"><span class="icon"><span class="feather-icon"><i data-feather="trash-2"></i></span></span></a>
													</div>
												</td>
											</tr>
										</tbody>
									</table>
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
      </div>
      <!-- / Page Footer -->`;