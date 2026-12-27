export const rcsvar = `<div class="container-xxl">
        <!-- Page Header -->
        <div class="hk-pg-header pg-header-wth-tab pt-7">
          <div class="d-flex">
            <div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
            <div class="d-flex flex-wrap justify-content-between flex-1">
              <div class="mb-lg-0 mb-2 me-8">
                <h1 class="pg-title"><i class="ri-copyright-fill me-1"></i>Class Registration</h1>
                <p>Register classes here to designated grade.</p>
              </div>
            </div>
          </div>
          <ul class="nav nav-line nav-light nav-tabs border-bottom mglist">
            <li class="nav-item">
              <a class="nav-link active" data-bs-toggle="tab" href="G9">
                <span class="nav-link-text">Grade 9</span>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" data-bs-toggle="tab" href="G10">
                <span class="nav-link-text">Grade 10</span>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" data-bs-toggle="tab" href="G11NS">
                <span class="nav-link-text">Grade 11 Natural</span>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" data-bs-toggle="tab" href="G11SS">
                <span class="nav-link-text">Grade 11 Social</span>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" data-bs-toggle="tab" href="G12NS">
                <span class="nav-link-text">Grade 12 Natural</span>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" data-bs-toggle="tab" href="G12SS">
                <span class="nav-link-text">Grade 12 Social</span>
              </a>
            </li>
          </ul>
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
                      <h6 class="card-title cog">Class Registration for Grade 9</h6>
                    </div>
                    <div class="card-body">
                      <form>
                        <div class="row">
                        <div class="mb-3 col-12 col-lg-6">
                          <label for="className" class="form-label">Class Name</label>
                          <input type="text" class="form-control" id="className" placeholder="Enter Class Name eg. Grade 9A , Grade 9B...">
                        </div>
                        <div class="mb-3 col-12 col-lg-6">
                          <label for="student_capacity" class="form-label">Number of Students (Holding Capacity)</label>
                          <input type="number" class="form-control" id="student_capacity" placeholder="Enter the class capacity (number of students)">
                        </div>
                        </div>
                        <div class="d-none m-1 error text-danger"></div>
                        <button type="submit" class="btn btn-primary">Register Class</button>
                      </form>
                    </div>
                  </div>
                </div>
                <div class="col-lg-12 mt-4">
                  <div class="card">
                    <div class="card-header">
                      <h6 class="card-title cog">Grade 9 Registered Classes List</h6>
                    </div>
                    <div class="card-body p-0">
                      <table class="table table-striped table-bordered">
                        <thead>
                          <tr>
                            <th>Class Name</th>
                            <th>Capacity</th>
                            <th>Actions</th>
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
  </div>`;