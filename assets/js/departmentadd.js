export const rdpvar = `
			<div class="container-xxl">
				<!-- Page Header -->
				<div class="hk-pg-header pg-header-wth-tab pt-7">
					<div class="d-flex">
						<div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
						<div class="d-flex flex-wrap justify-content-between flex-1">
							<div class="mb-lg-0 mb-2 me-8">
								<h1 class="pg-title"><i class="ri-community-fill me-1"></i>Department Registration</h1>
								<p>Register a department and its head representatives.</p>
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
									<div class="accordion accordion-card accordion-card-bold  accordion-soft" id="accordionCardExample">
                    <div class="accordion-item">
	                    <h2 class="accordion-header" id="card-headingOne">
	                      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#card-collapseOne" aria-expanded="true" aria-controls="card-collapseOne">
		                      Department Registration
	                      </button>
											</h2>
	                    <div id="card-collapseOne" class="accordion-collapse collapse show" aria-labelledby="card-headingOne" data-bs-parent="#accordionCardExample">
	                      <div class="accordion-body">
											    <form>
												    <div class="row">
													    <div class="col-lg-6">
														    <div class="form-group">
															    <label for="departmentName">Department Name</label>
															    <input type="text" class="form-control" id="departmentName" placeholder="Enter department name" required>
														    </div>
													    </div>
													    <div class="col-lg-6">
														    <div class="form-group">
															    <label for="departmentHead">Department Head</label>
															    <input type="text" class="form-control" id="departmentHead" placeholder="Enter head of department name" required>
														    </div>
													    </div>
												    </div>
												    <div class="row">
													    <div class="col-lg-12">
													    	<div class="form-group">
													    		<label for="description">Description</label>
													    		<textarea class="form-control" id="description" rows="3" placeholder="Enter department description"></textarea>
													    	</div>
												    	</div>
											    	</div>
												    <button type="submit" class="btn btn-primary">Register Department</button>
											    </form>
								          <div class="d-none" id="radial_chart_5"></div>
												</div>
	                    </div>
                    </div>
									</div>
								</div>
								<div class="col-lg-12 mt-4">
									<div class="card">
										<div class="card-header">
											<h6 class="card-title">Registered Departments</h6>
										</div>
										<div class="card-body p-0">
											<table class="table table-striped table-bordered">
												<thead>
													<tr>
														<th>Department Name</th>
														<th>Department Head</th>
														<th>Description</th>
														<th>Actions</th>
													</tr>
												</thead>
												<tbody>
													<tr>
														<td colspan="4">Loading</td>
													</tr>
												</tbody>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="tab-pane fade" id="grade-10">
							<!-- Content for Grade 10 -->
							<p>Content for Grade 10 will be added here.</p>
						</div>
						<div class="tab-pane fade" id="grade-11-natural">
							<!-- Content for Grade 11 Natural -->
							<p>Content for Grade 11 Natural will be added here.</p>
						</div>
					</div>
				</div>
		<!-- /Main Content -->
		<div class="toast-container position-fixed bottom-0 end-0 p-3">
      <div id="toastMessage" class="toast align-items-center text-bg-primary border-0" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="d-flex">
          <div class="toast-body">Ready</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>
    </div>
	</div>`;