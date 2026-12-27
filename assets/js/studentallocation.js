export const stao = `
			<div class="container-xxl">
				<div class="hk-pg-header pg-header-wth-tab pt-7">
					<div class="d-flex">
						<div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
						<div class="d-flex flex-wrap justify-content-between flex-1">
							<div class="mb-lg-0 mb-2 me-8">
								<h1 class="pg-title"><i class="ri-git-merge-line me-1"></i>Student Allocation</h1>
								<p>Allocate to designated grade and class registered students here.</p>
							</div>
						</div>
					</div>
					<ul id="main-grade-tabs" class="nav nav-line nav-light nav-tabs border-bottom">
						<li class="nav-item">
							<a class="nav-link active" data-grade-key="grade9" data-grade-val="9" href="#">
								<span class="nav-link-text">Grade 9</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-grade-key="grade10" data-grade-val="10" href="#">
								<span class="nav-link-text">Grade 10</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-grade-key="grade11-natural" data-grade-val="11" href="#">
								<span class="nav-link-text">Grade 11 Natural</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-grade-key="grade11-social" data-grade-val="11" href="#">
								<span class="nav-link-text">Grade 11 Social</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-grade-key="grade12-natural" data-grade-val="12" href="#">
								<span class="nav-link-text">Grade 12 Natural</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-grade-key="grade12-social" data-grade-val="12" href="#">
								<span class="nav-link-text">Grade 12 Social</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-grade-key="grade12-social" data-grade-val="12" href="#">
								<span class="nav-link-text">Unallocated</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-grade-key="grade12-social" data-grade-val="12" href="#">
								<span class="nav-link-text">Completed</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-grade-key="grade12-social" data-grade-val="12" href="#">
								<span class="nav-link-text">Transfered</span>
							</a>
						</li>
					</ul>
				</div>
				<div class="card text-center mt-2">
                    <div class="card-header bg-primary-light-4">
						<ul id="class-tabs" class="nav nav-tabs card-header-tabs">
							</ul>
					</div>
					<div class="card-body p-0">
						<div class="table-responsive">
							<table id="student_allocation_table" class="table table-striped table-bordered w-100">
								<thead>
									<tr>
										<th>No.</th>
										<th>Student ID & Name</th>
										<th>Sex</th>
										<th>Batch</th>
										<th>Grade</th>
										<th>Class</th>
										<th>Action</th>
									</tr>
								</thead>
								<tbody>
									</tbody>
							</table>
						</div>
						<div id="table-info" class="p-3 text-muted">Select a grade and class to view students.</div>
					</div>
				</div>
			</div>
		`;