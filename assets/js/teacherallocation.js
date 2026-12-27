export const thalvar = `
			<div class="container-xxl">
				<div class="hk-pg-header pg-header-wth-tab pt-7">
					<div class="d-flex">
						<div class="bchome bg-primary text-white p-2 card me-3 text-center" style="min-width: 60px;">Back<br><i class="zmdi zmdi-arrow-left"></i></div>
						<div class="d-flex flex-wrap justify-content-between flex-1">
							<div class="mb-lg-0 mb-2 me-8">
								<h1 class="pg-title"><i class="ri-git-merge-line me-1"></i>Teacher Allocation</h1>
								<p>Allocate to designated grade and class registered teachers here.</p>
							</div>
						</div>
					</div>
					<ul id="main-grade-tabs" class="nav nav-line nav-light nav-tabs border-bottom">
						<li class="nav-item">
							<a class="nav-link active" data-bs-toggle="tab" data-grade-key="G9" data-grade-val="9">
								<span class="nav-link-text">Grade 9</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" data-grade-key="G10" data-grade-val="10">
								<span class="nav-link-text">Grade 10</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" data-grade-key="G11NS" data-grade-val="11">
								<span class="nav-link-text">Grade 11 Natural</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" data-grade-key="G11SS" data-grade-val="11">
								<span class="nav-link-text">Grade 11 Social</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" data-grade-key="G12NS" data-grade-val="12">
								<span class="nav-link-text">Grade 12 Natural</span>
							</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" data-bs-toggle="tab" data-grade-key=G12SS" data-grade-val="12">
								<span class="nav-link-text">Grade 12 Social</span>
							</a>
						</li>
					</ul>
				</div>
				<div class="card mt-2">
                    <div class="card-header bg-primary-light-4 py-2">
										<div class="col-auto cgshow">Grade 9</div>
										<div type="button" class="btn btn-primary py-1 cgsave">Save</div>
					</div>
					<div class="card-body p-0">
						<div class="table-responsive">
							<table id="student_allocation_table" class="table table-striped text-nowrap table-bordered w-100">
								<thead>
								</thead>
								<tbody>
								</tbody>
							</table>
						</div>
						<div id="table-info" class="p-3 text-muted">Select a grade and class to view students.</div>
					</div>
				</div>
			</div>






			  <!-- --- THE FLOATING UI COMPONENT INSTANCE PANEL --- -->
  <div id="globalPopover" class="custom-popover-wrapper">
    <div class="custom-popover-header">Select Staff Member</div>
    <div class="custom-popover-body">
      <ul class="chat-contacts-list list-group list-group-flush">

        

      </ul>
    </div>
  </div>
		`;




//click teacher start

let currentTriggerButton = null;
let isInitialized = false;

export function clickteacher() {
  const popover = document.getElementById('globalPopover');
  if (!popover) return;

  // Move popover to body once
  if (popover.parentElement !== document.body) {
    document.body.appendChild(popover);
  }

  if (isInitialized) return;
  isInitialized = true;

  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.contact-popover-trigger');
    if (!btn) return;

    e.stopPropagation();

    if (currentTriggerButton === btn) {
      closePopover();
      return;
    }

    currentTriggerButton = btn;
    popover.style.display = 'block';

    const rect = btn.getBoundingClientRect();
    let topPos = rect.bottom + window.scrollY + 6;
    let leftPos = rect.left + window.scrollX;

    const popoverWidth = popover.offsetWidth;
    const viewportWidth = window.innerWidth;

    if (rect.left + popoverWidth > viewportWidth) {
      leftPos = (rect.right + window.scrollX) - popoverWidth;
    }
    if (leftPos < 0) leftPos = 10;

    popover.style.top = topPos + 'px';
    popover.style.left = leftPos + 'px';
  });

  document.body.addEventListener('click', (e) => {
    const item = e.target.closest('.chat-contacts-list .list-group-item');
    if (!item) return;

    e.stopPropagation();
    if (!currentTriggerButton) return;

    const selectedName = item.getAttribute('data-name');
    const selectedKey = item.getAttribute('data-key');
    const selectedID = item.getAttribute('data-id');
    const targetParentCell = currentTriggerButton.closest('td');
    
    targetParentCell.innerHTML = `
      <div data-key="${selectedKey}" data-id="${selectedID}" data-name="${selectedName}" class="d-inline border border-dashed p-1 px-5 border-hover rounded-2 contact-popover-trigger text-primary">
        ${selectedName.split(':').join(" ")}
      </div>`;

    closePopover();
    // NO MORE clickteacher() recursion here! 
  });

  document.addEventListener('click', (e) => {
    if (!popover.contains(e.target)) {
      closePopover();
    }
  });

  function closePopover() {
    popover.style.display = 'none';
    currentTriggerButton = null;
  }
}


//click teacher end


export function listalteacher(allt){
	document.querySelector("#globalPopover ul").innerHTML ='';
	Object.keys(allt).forEach(key => {
		document.querySelector("#globalPopover ul").innerHTML += `<!-- Contact Item Row 1 -->
				<li class="list-group-item" data-key="${key}" data-id="${allt[key]['teid']}" data-name="${allt[key]['fnm']}">
					<div class="media">
						<div class="media-head">
							<div class="avatar avatar-sm avatar-rounded position-relative">
								<!-- Inline SVG to guarantee avatar view placeholder without external network images -->
								<svg class="avatar-img" viewBox="0 0 100 100" xmlns="http://w3.org"><circle cx="50" cy="50" r="50" fill="#90caf9"/><circle cx="50" cy="40" r="20" fill="#fff"/><path d="M20,80 C20,60 80,60 80,80" fill="#fff"/></svg>
								<span class="badge badge-success badge-indicator position-bottom-end-overflow-1"></span>
							</div>
						</div>
						<div class="media-body">
							<div>
								<div class="user-name">${allt[key]['fnm'].split(":").join(" ")}</div>
								<div class="user-last-chat">Studied: ${allt[key]['fos']}</div>
							</div>
							<div style="text-align: right;">
								<!--div class="last-chat-time">Teacher</div-->
								<!--span class="badge badge-primary badge-sm badge-pill">15</span-->
							</div>
						</div>
					</div>
				</li>`;
	});
}
