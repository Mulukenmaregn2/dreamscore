export const sureg = `
			<div class="container-xxl">
				<!-- Page Header -->
				<div class="hk-pg-header pg-header-wth-tab pt-7">
					<div class="d-flex">
            <div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
						<div class="d-flex flex-wrap justify-content-between flex-1">
							<div class="mb-lg-0 mb-2 me-8">
								<h1 class="pg-title"><i class="ri-book-3-line me-1"></i>Subject Registration</h1>
								<p>Register subjects that students learn in each grade.</p>
							</div>
						</div>
					</div>
				</div>
				<!-- /Page Header -->

				<!-- Page Body -->
				<div>
					<div class="tab-content">
						<div class="tab-pane fade show active" id="grade-9">
							<div class="row">
								<div class="col-lg-12">
									<div class="card">
										<div class="card-header">
											<h6 class="card-title cog">Subject Registration</h6>
										</div>
										<div class="card-body">
											<form>
												<div class="row">
													<div class="col-lg-6">
														<div class="form-group">
															<label for="subjectName">Subject Name</label>
															<input type="text" class="form-control" id="subjectName" placeholder="Enter subject name" required>
														</div>
													</div>
													<div class="col-lg-6">
														<div class="form-group">
															<label for="subjectCode">Subject Code</label>
															<input type="text" class="form-control" id="subjectCode" placeholder="Enter subject code" required>
														</div>
													</div>
										      <div class="col-lg-6 mb-2">
											      <label for="subjectDepartment" class="form-label">Subject Grade</label>
											      <select class="form-select" id="subjectDepartment" required>
												      <option disabled>Select</option>
												      <option value="G9">Grade 9</option>
												      <option value="G10">Grade 10</option>
												      <option value="G11NS">Grade 11 Natural</option>
												      <option value="G11SS">Grade 11 Social</option>
												      <option value="G12NS">Grade 12 Natural</option>
												      <option value="G12SS">Grade 12 Social</option>
											      </select>
										      </div>
												</div>
												<div class="d-none m-1 error text-danger"></div>
												<button type="submit" class="btn btn-primary">Register Subject</button>
											</form>
										</div>
									</div>
								</div>
								<div class="col-lg-12 mt-4">
					<ul class="nav nav-line nav-light nav-tabs border-bottom mb-3 mglist">
						<li class="nav-item">
							<a class="nav-link active" data-bs-toggle="tab" href="G9.html">
								<span class="nav-link-text">Grade 9</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" href="G10.html">
								<span class="nav-link-text">Grade 10</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" href="G11NS.html">
								<span class="nav-link-text">Grade 11 Natural</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" href="G11SS.html">
								<span class="nav-link-text">Grade 11 Social</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" href="G12NS.html">
								<span class="nav-link-text">Grade 12 Natural</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" href="G12SS.html">
								<span class="nav-link-text">Grade 12 Social</span>
							</a>
						</li>
					</ul>
									<div class="card">
										<div class="card-header">
											<h6 class="card-title cog">Grade 9 Registered Subjects List</h6>
										</div>
										<div class="card-body p-0">
											<table class="table table-striped table-bordered">
												<thead>
													<tr>
														<th>Subject Name</th>
														<th>Subject Code</th>
														<th>Status</th>
													</tr>
												</thead>
												<tbody>
												</tbody>
											</table>
											<p class="text-muted">Loading...</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<!--div class="tab-pane fade" id="grade-11-natural">
							Content for Grade 11 Natural
							<p>Content for Grade 11 Natural will be added here.</p>
						</div-->
					</div>
				</div>
		<!-- /Main Content -->
	</div>`;