// // // // // frappe.pages['tracker-viewer'].on_page_load = function(wrapper) {
// // // // // 	var page = frappe.ui.make_app_page({
// // // // // 		parent: wrapper,
// // // // // 		title: 'Tracker Viewer',
// // // // // 		single_column: true
// // // // // 	});
// // // // // }

// // // // frappe.pages['tracker-viewer'].on_page_load = function (wrapper) {
// // // //     const page = frappe.ui.make_app_page({
// // // //         parent: wrapper,
// // // //         title: '🔍 Tracker Viewer',
// // // //         single_column: true
// // // //     });

	

// // // //     // === Modern Search UI ===
// // // //     const formWrapper = $(`
// // // // 		<div class="card shadow-sm p-3 mb-4">
// // // // 			<div class="row">
// // // // 				<div class="col-md-2 mb-2">
// // // // 					<input type="text" class="form-control" id="urn_input" placeholder="URN">
// // // // 				</div>
// // // // 				<div class="col-md-2 mb-2">
// // // // 					<input type="text" class="form-control" id="loan_no_input" placeholder="Loan No">
// // // // 				</div>
// // // // 				<div class="col-md-2 mb-2">
// // // // 					<input type="date" class="form-control" id="date_input" placeholder="Date">
// // // // 				</div>
// // // // 				<div class="col-md-3 mb-2">
// // // // 					<input type="text" class="form-control" id="policy_no_input" placeholder="Policy No">
// // // // 				</div>
// // // // 				<div class="col-md-3 mb-2">
// // // // 					<input type="text" class="form-control" id="regn_no_input" placeholder="Regn No">
// // // // 				</div>
// // // // 			</div>
// // // // 			<div class=" text-right mt-2">
// // // // 				<button class="btn btn-gradient px-4 text-white font-weight-bold" id="search_btn">
// // // // 					<i class="fa fa-search mr-2"></i> Search
// // // // 				</button>
// // // // 			</div>
// // // // 		</div>
// // // // 	`).appendTo(page.body);

// // // //     const result_area = $('<div class="row" id="tracker_results"></div>').appendTo(page.body);

// // // //     // Gradient button style
// // // //     $('<style>').html(`
// // // //         .btn-gradient {
// // // //             background: #1e1a4b;
// // // //             border: none;
// // // //             border-radius: 0;
// // // //         }
// // // //         .tracker-card {
// // // //             border-radius: 12px;
// // // //             overflow: hidden;
// // // //             transition: transform 0.1s ease, box-shadow 0.2s ease;
// // // //         }
// // // //         .tracker-card:hover {
// // // //             transform: translateY(-4px);
// // // //             box-shadow: 0 6px 18px rgba(0,0,0,0.1);
// // // //         }
// // // //         .tracker-header {
// // // //             background: #1e1a4b;
// // // //             padding: 12px 16px;
// // // //             color: #fff;
// // // //             font-size: 15px;
// // // //             font-weight: 600;
// // // //             display: flex;
// // // //             justify-content: space-between;
// // // //             align-items: center;
// // // //             cursor: pointer;
// // // //         }
// // // //         .tracker-header .badge {
// // // //             font-size: 0.75rem;
// // // //         }
// // // //         .card-body {
// // // //             font-size: 14px;
// // // //             line-height: 1.5;
// // // //         }
// // // //         .detail-label {
// // // //             font-size: 12px;
// // // //             color: #6c757d;
// // // //         }
// // // //         .detail-value {
// // // //             font-size: 14px;
// // // //             font-weight: 600;
// // // //         }
// // // //     `).appendTo("head");
// // // // 	$('<style>').html(`
// // // // 		.layout-main-section {
// // // // 			padding: 10px !important;
// // // // 		}
// // // // 	`).appendTo("head");
			
// // // // 	$('<style>').html(`
// // // // 		.bg-dark {
// // // // 			background-color: #00b2ffb0 !important; /* Your custom color */
// // // // 			color: #fff !important; /* Optional: ensure text remains readable */
// // // // 		}
// // // // 	`).appendTo("head");


// // // //     // === Search click ===
// // // //     $('#search_btn').on('click', function () {
// // // // 		const filters = {};

// // // // 		const urn = $('#urn_input').val().trim();
// // // // 		const loan_no = $('#loan_no_input').val().trim();
// // // // 		const date = $('#date_input').val();
// // // // 		const policy_no = $('#policy_no_input').val().trim();
// // // // 		const regn_no = $('#regn_no_input').val().trim();

// // // // 		if (urn) filters["uno"] = urn;
// // // // 		if (loan_no) filters["loan_no"] = loan_no;
// // // // 		if (date) filters["date"] = date;
// // // // 		if (policy_no) filters["policy_no"] = policy_no;
// // // // 		if (regn_no) filters["regn_no"] = regn_no;

// // // // 		result_area.empty();
// // // // 		customer_info_area.empty();
// // // // 		latestTrackerData = [];
// // // // 		exportBtn.addClass('d-none');

// // // // 		const filterKeys = Object.keys(filters);

// // // // 		if (!filterKeys.length) {
// // // // 			result_area.html(`
// // // // 				<div class="col-12 text-center">
// // // // 					<div class="alert alert-warning">⚠️ Please enter at least one search filter.</div>
// // // // 				</div>
// // // // 			`);
// // // // 			return;
// // // // 		}

// // // // 		if (filterKeys.length > 1) {
// // // // 			result_area.html(`
// // // // 				<div class="col-12 text-center">
// // // // 					<div class="alert alert-danger">❌ Please use only ONE filter at a time.</div>
// // // // 				</div>
// // // // 			`);
// // // // 			return;
// // // // 		}

// // // // 		if (filters.uno || filters.loan_no || filters.policy_no || filters.regn_no || filters.date) {
// // // // 			frappe.call({
// // // // 				method: 'car_loan.api.get_customer',
// // // // 				args: { filters },
// // // // 				callback: function (res) {
// // // // 					if (res.message) {
// // // // 						const customer = res.message;
// // // // 						const labelMap = {
// // // // 							urn_our_indication: "URN",
// // // // 							policy_no: "Policy No",
// // // // 							loan_no: "Loan No",
// // // // 							permanent_address: "Permanent Address",
// // // // 							dt: "Date",
// // // // 							regn_no: "Regn No"
// // // // 						};

// // // // 						const html = Object.entries(customer)
// // // // 							.filter(([key]) => labelMap[key])
// // // // 							.map(([key, value]) => `
// // // // 								<div class="mb-2">
// // // // 									<div class="detail-label">${labelMap[key]}</div>
// // // // 									<div class="detail-value">${value || '-'}</div>
// // // // 								</div>
// // // // 							`).join('');

// // // // 						customer_info_area.html(`
// // // // 							<div class="card shadow-sm p-3 bg-white rounded">
// // // // 								<h5 class="mb-3">👤 Customer Information</h5>
// // // // 								${html}
// // // // 							</div>
// // // // 						`);
// // // // 					}
// // // // 				}
// // // // 			});
// // // // 		}


// // // // 		// === Tracker search with multiple filters ===
// // // // 		frappe.call({
// // // // 			method: 'car_loan.car_loan.report.tracker.tracker.execute',
// // // // 			args: { filters },
// // // // 			callback: function (r) {
// // // // 				if (r.message && r.message.length > 1) {
// // // // 					const data = r.message[1];
// // // // 					latestTrackerData = data;

// // // // 					if (data.length) {
// // // // 						exportBtn.removeClass('d-none');
// // // // 						const grouped = {};
// // // // 						data.forEach(row => {
// // // // 							const type = row.contact_type || "Uncategorized";
// // // // 							if (!grouped[type]) grouped[type] = [];
// // // // 							grouped[type].push(row);
// // // // 						});
// // // // 						Object.entries(grouped).forEach(([type, trackers], index) => {
// // // // 						const safeTypeId = type.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
// // // // 						const isFirstGroup = index === 0;
// // // // 						const collapseClass = isFirstGroup ? 'show' : '';

// // // // 						const section = $(`
// // // // 							<div class="col-12 mb-3">
// // // // 								<div class="card border-0 shadow-sm">
// // // // 									<div class="card-header bg-dark text-white font-weight-bold group-toggle" data-target="#group-${safeTypeId}" style="cursor: pointer;">
// // // // 										<i class="fa fa-folder mr-2"></i>${type}
// // // // 										<i class="fa fa-chevron-${isFirstGroup ? 'up' : 'down'} float-right"></i>
// // // // 									</div>
// // // // 									<div class="card-body row collapse ${collapseClass}" id="group-${safeTypeId}" style="padding-top: 1rem;"></div>
// // // // 								</div>
// // // // 							</div>
// // // // 						`);


// // // // 							result_area.append(section);

// // // // 							const groupContainer = section.find('.card-body');

// // // // 							trackers.forEach(row => {
// // // // 								const card = $(`
// // // // 									<div class="col-md-6 col-lg-4 mb-4">
// // // // 										<div class="card tracker-card shadow-sm">
// // // // 											<div class="tracker-header clickable" data-tracker="${row.name}">
// // // // 												<div><i class="fa fa-id-badge mr-2"></i>${row.name}</div>
// // // // 												<span class="badge badge-light text-dark">${row.contact_type}</span>
// // // // 											</div>
// // // // 											<div id="details-${row.name}" class="collapse"></div>
// // // // 										</div>
// // // // 									</div>
// // // // 								`);
// // // // 								groupContainer.append(card);
// // // // 							});
// // // // 						});
// // // // 						result_area.on('click', '.group-toggle', function () {
// // // // 							const target = $(this).data('target');
// // // // 							$(target).collapse('toggle');

// // // // 							const icon = $(this).find('.fa-chevron-down, .fa-chevron-up');
// // // // 							icon.toggleClass('fa-chevron-down fa-chevron-up');
// // // // 						});

// // // // 				} else {
// // // // 					result_area.html(`
// // // // 						<div class="col-12 text-center">
// // // // 							<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
// // // // 						</div>
// // // // 					`);
// // // // 				}
// // // // 					} else {
// // // // 						result_area.html(`
// // // // 							<div class="col-12 text-center">
// // // // 								<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
// // // // 							</div>
// // // // 						`);
// // // // 					}
// // // // 				}
			
// // // // 		});
// // // // 	});



// // // //     // === Expand card for details ===
// // // //     result_area.on('click', '.tracker-header.clickable', function () {
// // // //         const tracker_id = $(this).data('tracker');
// // // //         const details_container = $(`#details-${tracker_id}`);

// // // //         if (details_container.hasClass('showing')) {
// // // //             details_container.removeClass('showing').slideUp();
// // // //             return;
// // // //         }

// // // //         $('.collapse.showing').slideUp().removeClass('showing');

// // // //         frappe.call({
// // // //             method: 'car_loan.api.get_tracker_by_id',
// // // //             args: { tracker_id },
// // // //             callback: function (r) {
// // // //                 if (r.message) {
// // // //                     const details = r.message;

// // // //                     const labelMap = {
// // // //                         name: "Tracker ID",
// // // //                         contact_type: "Status",
// // // //                         remarks: "Remarks",
// // // //                         contact_no: "Contact Number",
// // // // 						assigned_to:"Assigned To",
// // // //                         permanent_address: "Address",
// // // //                         loan_no: "Loan Number",
// // // //                         date: "Tracking Date",
// // // //                         cm_name: "CM Name",
// // // //                         fast_tag: "PAN / Fast Tag",
// // // //                         tenure: "Loan Tenure",
// // // //                         make: "Vehicle Make",
// // // //                         regn_no: "Registration No",
// // // //                         url: "Reference URL"
// // // //                     };

// // // //                     const html = Object.entries(details)
// // // //                         .filter(([key]) => labelMap[key])
// // // //                         .map(([key, value]) => `
// // // //                             <div class="mb-2">
// // // //                                 <div class="detail-label">${labelMap[key]}</div>
// // // //                                 <div class="detail-value">${value || '-'}</div>
// // // //                             </div>
// // // //                         `).join('');

// // // //                     details_container
// // // //                         .html(`<div class="card-body bg-light">${html}</div>`)
// // // //                         .addClass('showing')
// // // //                         .slideDown();
// // // //                 } else {
// // // //                     details_container
// // // //                         .html('<div class="card-body text-muted">No details found for this entry.</div>')
// // // //                         .addClass('showing')
// // // //                         .slideDown();
// // // //                 }
// // // //             }
// // // //         });
		
// // // //     });
// // // // 	const customer_info_area = $(`
// // // // 		<div class="mb-4" id="customer_info_area"></div>
// // // // 	`).prependTo(page.body);
	

// // // // 	const exportBtn = $(`
// // // // 		<button class="btn btn-success ml-2 d-none" id="export_btn">
// // // // 			<i class="fa fa-download mr-1"></i> Export CSV
// // // // 		</button>
// // // // 	`).appendTo(formWrapper.find('.text-right'));
// // // // 	let latestTrackerData = [];
// // // // 	$('#export_btn').on('click', function () {
// // // //     if (!latestTrackerData.length) return;

// // // //     const headers = [
// // // //         "Tracker ID", "Status", "Remarks", "Contact Number", "Address",
// // // //         "Loan Number", "Tracking Date", "CM Name", "PAN / Fast Tag",
// // // //         "Loan Tenure", "Vehicle Make", "Registration No", "Reference URL"
// // // //     ];

// // // //     const keys = [
// // // //         "name", "contact_type", "remarks", "contact_no", "permanent_address",
// // // //         "loan_no", "date", "cm_name", "fast_tag", "tenure", "make", "regn_no", "url"
// // // //     ];

// // // //     const csvRows = [headers.join(",")];

// // // //     latestTrackerData.forEach(row => {
// // // //         const values = keys.map(k => `"${(row[k] || "").replace(/"/g, '""')}"`);
// // // //         csvRows.push(values.join(","));
// // // //     });

// // // //     const csvContent = csvRows.join("\n");
// // // //     const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
// // // //     const link = document.createElement("a");
// // // //     link.href = URL.createObjectURL(blob);
// // // //     link.download = `tracker_export_${new Date().toISOString().slice(0,10)}.csv`;
// // // //     link.click();
// // // // });

// // // // };


// // // // frappe.pages['tracker-viewer'].on_page_load = function(wrapper) {
// // // // 	var page = frappe.ui.make_app_page({
// // // // 		parent: wrapper,
// // // // 		title: 'Tracker Viewer',
// // // // 		single_column: true
// // // // 	});
// // // // }

// // // frappe.pages['tracker-viewer'].on_page_load = function (wrapper) {
// // //     const page = frappe.ui.make_app_page({
// // //         parent: wrapper,
// // //         title: '🔍 Tracker Viewer',
// // //         single_column: true
// // //     });

// // // 	// Load jQuery UI if not already loaded
// // // if (typeof $.ui === "undefined" || typeof $.ui.autocomplete === "undefined") {
// // //     frappe.require([
// // //         "https://code.jquery.com/ui/1.12.1/jquery-ui.min.js",
// // //         "https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css"
// // //     ], function () {
// // //         setupUrnAutocomplete(); // call after it's loaded
// // //     });
// // // } else {
// // //     setupUrnAutocomplete();
// // // }

// // //     // === Modern Search UI ===
// // //     const formWrapper = $(`
// // // 		<div class="card shadow-sm p-3 mb-4">
// // // 			<div class="row">
// // // 				<div class="col-md-2 mb-2">
// // // 					<input type="text" class="form-control" id="urn_input" placeholder="URN">
// // // 				</div>
// // // 				<div class="col-md-2 mb-2">
// // // 					<input type="text" class="form-control" id="loan_no_input" placeholder="Loan No">
// // // 				</div>
// // // 				<div class="col-md-2 mb-2">
// // // 					<input type="date" class="form-control" id="date_input" placeholder="Date">
// // // 				</div>
// // // 				<div class="col-md-3 mb-2">
// // // 					<input type="text" class="form-control" id="policy_no_input" placeholder="Policy No">
// // // 				</div>
// // // 				<div class="col-md-3 mb-2">
// // // 					<input type="text" class="form-control" id="regn_no_input" placeholder="Regn No">
// // // 				</div>
// // // 			</div>
// // // 			<div class=" text-right mt-2">
// // // 				<button class="btn btn-gradient px-4 text-white font-weight-bold" id="search_btn">
// // // 					<i class="fa fa-search mr-2"></i> Search
// // // 				</button>
// // // 			</div>
// // // 		</div>
// // // 	`).appendTo(page.body);
// // // 	function setupUrnAutocomplete() {
// // // 		$("#urn_input").autocomplete({
// // // 			source: function (request, response) {
// // // 				frappe.call({
// // // 					method: "car_loan.api.get_urns",
// // // 					args: {
// // // 						text: request.term
// // // 					},
// // // 					callback: function (r) {
// // // 						if (r.message) {
// // // 							response(r.message);
// // // 						}
// // // 					}
// // // 				});
// // // 			},
// // // 			minLength: 2,
// // // 			delay: 300
// // // 		});
// // // 	}
// // //     const result_area = $('<div class="row" id="tracker_results"></div>').appendTo(page.body);

// // //     // Gradient button style
// // //     $('<style>').html(`
// // //         .btn-gradient {
// // //             background: #1e1a4b;
// // //             border: none;
// // //             border-radius: 0;
// // //         }
// // //         .tracker-card {
// // //             border-radius: 12px;
// // //             overflow: hidden;
// // //             transition: transform 0.1s ease, box-shadow 0.2s ease;
// // //         }
// // //         .tracker-card:hover {
// // //             transform: translateY(-4px);
// // //             box-shadow: 0 6px 18px rgba(0,0,0,0.1);
// // //         }
// // //         .tracker-header {
// // //             background: #1e1a4b;
// // //             padding: 12px 16px;
// // //             color: #fff;
// // //             font-size: 15px;
// // //             font-weight: 600;
// // //             display: flex;
// // //             justify-content: space-between;
// // //             align-items: center;
// // //             cursor: pointer;
// // //         }
// // //         .tracker-header .badge {
// // //             font-size: 0.75rem;
// // //         }
// // //         .card-body {
// // //             font-size: 14px;
// // //             line-height: 1.5;
// // //         }
// // //         .detail-label {
// // //             font-size: 12px;
// // //             color: #6c757d;
// // //         }
// // //         .detail-value {
// // //             font-size: 14px;
// // //             font-weight: 600;
// // //         }
// // //     `).appendTo("head");
// // // 	$('<style>').html(`
// // // 		.layout-main-section {
// // // 			padding: 10px !important;
// // // 		}
// // // 	`).appendTo("head");
			
// // // 	$('<style>').html(`
// // // 		.bg-dark {
// // // 			background-color: #00b2ffb0 !important; /* Your custom color */
// // // 			color: #fff !important; /* Optional: ensure text remains readable */
// // // 		}
// // // 	`).appendTo("head");


// // //     // === Search click ===
// // //     $('#search_btn').on('click', function () {
// // // 		const filters = {};

// // // 		const urn = $('#urn_input').val().trim();
// // // 		const loan_no = $('#loan_no_input').val().trim();
// // // 		const date = $('#date_input').val();
// // // 		const policy_no = $('#policy_no_input').val().trim();
// // // 		const regn_no = $('#regn_no_input').val().trim();

// // // 		if (urn) filters["uno"] = urn;
// // // 		if (loan_no) filters["loan_no"] = loan_no;
// // // 		if (date) filters["date"] = date;
// // // 		if (policy_no) filters["policy_no"] = policy_no;
// // // 		if (regn_no) filters["regn_no"] = regn_no;

// // // 		result_area.empty();
// // // 		customer_info_area.empty();
// // // 		latestTrackerData = [];
// // // 		exportBtn.addClass('d-none');

// // // 		const filterKeys = Object.keys(filters);

// // // 		if (!filterKeys.length) {
// // // 			result_area.html(`
// // // 				<div class="col-12 text-center">
// // // 					<div class="alert alert-warning">⚠️ Please enter at least one search filter.</div>
// // // 				</div>
// // // 			`);
// // // 			return;
// // // 		}

// // // 		if (filterKeys.length > 1) {
// // // 			result_area.html(`
// // // 				<div class="col-12 text-center">
// // // 					<div class="alert alert-danger">❌ Please use only ONE filter at a time.</div>
// // // 				</div>
// // // 			`);
// // // 			return;
// // // 		}

// // // 		if (filters.uno || filters.loan_no || filters.policy_no || filters.regn_no || filters.date) {
// // // 			frappe.call({
// // // 				method: 'car_loan.api.get_customer',
// // // 				args: { filters },
// // // 				callback: function (res) {
// // // 					if (res.message) {
// // // 						const customer = res.message;
// // // 						const labelMap = {
// // // 							urn_our_indication: "URN",
// // // 							policy_no: "Policy No",
// // // 							loan_no: "Loan No",
// // // 							permanent_address: "Permanent Address",
// // // 							dt: "Date",
// // // 							regn_no: "Regn No"
// // // 						};

// // // 						const html = Object.entries(customer)
// // // 							.filter(([key]) => labelMap[key])
// // // 							.map(([key, value]) => `
// // // 								<div class="mb-2">
// // // 									<div class="detail-label">${labelMap[key]}</div>
// // // 									<div class="detail-value">${value || '-'}</div>
// // // 								</div>
// // // 							`).join('');

// // // 						customer_info_area.html(`
// // // 							<div class="card shadow-sm p-3 bg-white rounded">
// // // 								<h5 class="mb-3">👤 Customer Information</h5>
// // // 								${html}
// // // 							</div>
// // // 						`);
// // // 					}
// // // 				}
// // // 			});
// // // 		}


// // // 		// === Tracker search with multiple filters ===
// // // 		frappe.call({
// // // 			method: 'car_loan.car_loan.report.tracker.tracker.execute',
// // // 			args: { filters },
// // // 			callback: function (r) {
// // // 				if (r.message && r.message.length > 1) {
// // // 					const data = r.message[1];
// // // 					latestTrackerData = data;

// // // 					if (data.length) {
// // // 						exportBtn.removeClass('d-none');
// // // 						const grouped = {};
// // // 						data.forEach(row => {
// // // 							const type = row.contact_type || "Uncategorized";
// // // 							if (!grouped[type]) grouped[type] = [];
// // // 							grouped[type].push(row);
// // // 						});
// // // 						Object.entries(grouped).forEach(([type, trackers], index) => {
// // // 						const safeTypeId = type.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
// // // 						const isFirstGroup = index === 0;
// // // 						const collapseClass = isFirstGroup ? 'show' : '';

// // // 						const section = $(`
// // // 							<div class="col-12 mb-3">
// // // 								<div class="card border-0 shadow-sm">
// // // 									<div class="card-header bg-dark text-white font-weight-bold group-toggle" data-target="#group-${safeTypeId}" style="cursor: pointer;">
// // // 										<i class="fa fa-folder mr-2"></i>${type}
// // // 										<i class="fa fa-chevron-${isFirstGroup ? 'up' : 'down'} float-right"></i>
// // // 									</div>
// // // 									<div class="card-body row collapse ${collapseClass}" id="group-${safeTypeId}" style="padding-top: 1rem;"></div>
// // // 								</div>
// // // 							</div>
// // // 						`);


// // // 							result_area.append(section);

// // // 							const groupContainer = section.find('.card-body');

// // // 							trackers.forEach(row => {
// // // 								const card = $(`
// // // 									<div class="col-md-6 col-lg-4 mb-4">
// // // 										<div class="card tracker-card shadow-sm">
// // // 											<div class="tracker-header clickable" data-tracker="${row.name}">
// // // 												<div><i class="fa fa-id-badge mr-2"></i>${row.name}</div>
// // // 												<span class="badge badge-light text-dark">${row.contact_type}</span>
// // // 											</div>
// // // 											<div id="details-${row.name}" class="collapse"></div>
// // // 										</div>
// // // 									</div>
// // // 								`);
// // // 								groupContainer.append(card);
// // // 							});
// // // 						});
// // // 						result_area.on('click', '.group-toggle', function () {
// // // 							const target = $(this).data('target');
// // // 							$(target).collapse('toggle');

// // // 							const icon = $(this).find('.fa-chevron-down, .fa-chevron-up');
// // // 							icon.toggleClass('fa-chevron-down fa-chevron-up');
// // // 						});

// // // 				} else {
// // // 					result_area.html(`
// // // 						<div class="col-12 text-center">
// // // 							<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
// // // 						</div>
// // // 					`);
// // // 				}
// // // 					} else {
// // // 						result_area.html(`
// // // 							<div class="col-12 text-center">
// // // 								<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
// // // 							</div>
// // // 						`);
// // // 					}
// // // 				}
			
// // // 		});
// // // 	});



// // //     // === Expand card for details ===
// // //     result_area.on('click', '.tracker-header.clickable', function () {
// // //         const tracker_id = $(this).data('tracker');
// // //         const details_container = $(`#details-${tracker_id}`);

// // //         if (details_container.hasClass('showing')) {
// // //             details_container.removeClass('showing').slideUp();
// // //             return;
// // //         }

// // //         $('.collapse.showing').slideUp().removeClass('showing');

// // //         frappe.call({
// // //             method: 'car_loan.api.get_tracker_by_id',
// // //             args: { tracker_id },
// // //             callback: function (r) {
// // //                 if (r.message) {
// // //                     const details = r.message;

// // //                     const labelMap = {
// // //                         name: "Tracker ID",
// // //                         contact_type: "Status",
// // //                         remarks: "Remarks",
// // //                         contact_no: "Contact Number",
// // // 						assigned_to:"Assigned To",
// // //                         permanent_address: "Address",
// // //                         loan_no: "Loan Number",
// // //                         date: "Tracking Date",
// // //                         cm_name: "CM Name",
// // //                         fast_tag: "PAN / Fast Tag",
// // //                         tenure: "Loan Tenure",
// // //                         make: "Vehicle Make",
// // //                         regn_no: "Registration No",
// // //                         url: "Reference URL"
// // //                     };

// // //                     const html = Object.entries(details)
// // //                         .filter(([key]) => labelMap[key])
// // //                         .map(([key, value]) => `
// // //                             <div class="mb-2">
// // //                                 <div class="detail-label">${labelMap[key]}</div>
// // //                                 <div class="detail-value">${value || '-'}</div>
// // //                             </div>
// // //                         `).join('');

// // //                     details_container
// // //                         .html(`<div class="card-body bg-light">${html}</div>`)
// // //                         .addClass('showing')
// // //                         .slideDown();
// // //                 } else {
// // //                     details_container
// // //                         .html('<div class="card-body text-muted">No details found for this entry.</div>')
// // //                         .addClass('showing')
// // //                         .slideDown();
// // //                 }
// // //             }
// // //         });
		
// // //     });
// // // 	const customer_info_area = $(`
// // // 		<div class="mb-4" id="customer_info_area"></div>
// // // 	`).prependTo(page.body);
	

// // // 	const exportBtn = $(`
// // // 		<button class="btn btn-success ml-2 d-none" id="export_btn">
// // // 			<i class="fa fa-download mr-1"></i> Export CSV
// // // 		</button>
// // // 	`).appendTo(formWrapper.find('.text-right'));
// // // 	let latestTrackerData = [];
// // // 	$('#export_btn').on('click', function () {
// // //     if (!latestTrackerData.length) return;

// // //     const headers = [
// // //         "Tracker ID", "Status", "Remarks", "Contact Number", "Address",
// // //         "Loan Number", "Tracking Date", "CM Name", "PAN / Fast Tag",
// // //         "Loan Tenure", "Vehicle Make", "Registration No", "Reference URL"
// // //     ];

// // //     const keys = [
// // //         "name", "contact_type", "remarks", "contact_no", "permanent_address",
// // //         "loan_no", "date", "cm_name", "fast_tag", "tenure", "make", "regn_no", "url"
// // //     ];

// // //     const csvRows = [headers.join(",")];

// // //     latestTrackerData.forEach(row => {
// // //         const values = keys.map(k => `"${(row[k] || "").replace(/"/g, '""')}"`);
// // //         csvRows.push(values.join(","));
// // //     });

// // //     const csvContent = csvRows.join("\n");
// // //     const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
// // //     const link = document.createElement("a");
// // //     link.href = URL.createObjectURL(blob);
// // //     link.download = `tracker_export_${new Date().toISOString().slice(0,10)}.csv`;
// // //     link.click();
// // // });

// // // };



// // // frappe.pages['tracker-viewer'].on_page_load = function(wrapper) {
// // // 	var page = frappe.ui.make_app_page({
// // // 		parent: wrapper,
// // // 		title: 'Tracker Viewer',
// // // 		single_column: true
// // // 	});
// // // }

// // frappe.pages['tracker-viewer'].on_page_load = function (wrapper) {
// //     const page = frappe.ui.make_app_page({
// //         parent: wrapper,
// //         title: '🔍 Tracker Report',
// //         single_column: true
// //     });

// // 	// Load jQuery UI if not already loaded
// // if (typeof $.ui === "undefined" || typeof $.ui.autocomplete === "undefined") {
// //     frappe.require([
// //         "https://code.jquery.com/ui/1.12.1/jquery-ui.min.js",
// //         "https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css"
// //     ], function () {
// //         setupUrnAutocomplete(); // call after it's loaded
// //     });
// // } else {
// //     setupUrnAutocomplete();
// // }

// //     // === Modern Search UI ===
// //     const formWrapper = $(`
// // 		<div class="card shadow-sm p-3 mb-4">
// // 			<div class="row">
// // 				<div class="col-md-2 mb-2">
// // 					<input type="text" class="form-control" id="urn_input" placeholder="URN">
// // 				</div>
// // 				<div class="col-md-2 mb-2">
// // 					<input type="text" class="form-control" id="loan_no_input" placeholder="Loan No">
// // 				</div>
// // 				<div class="col-md-2 mb-2">
// // 					<input type="date" class="form-control" id="date_input" placeholder="Date">
// // 				</div>
// // 				<div class="col-md-3 mb-2">
// // 					<input type="text" class="form-control" id="policy_no_input" placeholder="Policy No">
// // 				</div>
// // 				<div class="col-md-3 mb-2">
// // 					<input type="text" class="form-control" id="regn_no_input" placeholder="Regn No">
// // 				</div>
// // 			</div>
// // 			<div class=" text-right mt-2">
// // 				<button class="btn btn-gradient px-4 text-white font-weight-bold" id="search_btn">
// // 					<i class="fa fa-search mr-2"></i> Search
// // 				</button>
// // 			</div>
// // 		</div>
// // 	`).appendTo(page.body);
// // 	function setupUrnAutocomplete() {
// // 		$("#urn_input").autocomplete({
// // 			source: function (request, response) {
// // 				frappe.call({
// // 					method: "car_loan.api.get_urns",
// // 					args: {
// // 						text: request.term
// // 					},
// // 					callback: function (r) {
// // 						if (r.message) {
// // 							response(r.message);
// // 						}
// // 					}
// // 				});
// // 			},
// // 			minLength: 2,
// // 			delay: 300
// // 		});
// // 	}
// //     const result_area = $('<div class="row" id="tracker_results"></div>').appendTo(page.body);

// //     // Gradient button style
// //     $('<style>').html(`
// //         .btn-gradient {
// //             background: #1e1a4b;
// //             border: none;
// //             border-radius: 0;
// //         }
// //         .tracker-card {
// //             border-radius: 12px;
// //             overflow: hidden;
// //             transition: transform 0.1s ease, box-shadow 0.2s ease;
// //         }
// //         .tracker-card:hover {
// //             transform: translateY(-4px);
// //             box-shadow: 0 6px 18px rgba(0,0,0,0.1);
// //         }
// //         .tracker-header {
// //             background: #1e1a4b;
// //             padding: 12px 16px;
// //             color: #fff;
// //             font-size: 15px;
// //             font-weight: 600;
// //             display: flex;
// //             justify-content: space-between;
// //             align-items: center;
// //             cursor: pointer;
// //         }
// //         .tracker-header .badge {
// //             font-size: 0.75rem;
// //         }
// //         .card-body {
// //             font-size: 14px;
// //             line-height: 1.5;
// //         }
// //         .detail-label {
// //             font-size: 12px;
// //             color: #6c757d;
// //         }
// //         .detail-value {
// //             font-size: 14px;
// //             font-weight: 600;
// //         }
// //     `).appendTo("head");
// // 	$('<style>').html(`
// // 		.layout-main-section {
// // 			padding: 10px !important;
// // 		}
// // 	`).appendTo("head");
			
// // 	$('<style>').html(`
// // 		.bg-dark {
// // 			background-color: #00b2ffb0 !important; /* Your custom color */
// // 			color: #fff !important; /* Optional: ensure text remains readable */
// // 		}
// // 	`).appendTo("head");


// //     // === Search click ===
// //     $('#search_btn').on('click', function () {
// // 		const filters = {};

// // 		const urn = $('#urn_input').val().trim();
// // 		const loan_no = $('#loan_no_input').val().trim();
// // 		const date = $('#date_input').val();
// // 		const policy_no = $('#policy_no_input').val().trim();
// // 		const regn_no = $('#regn_no_input').val().trim();

// // 		if (urn) filters["uno"] = urn;
// // 		if (loan_no) filters["loan_no"] = loan_no;
// // 		if (date) filters["date"] = date;
// // 		if (policy_no) filters["policy_no"] = policy_no;
// // 		if (regn_no) filters["regn_no"] = regn_no;

// // 		result_area.empty();
// // 		customer_info_area.empty();
// // 		latestTrackerData = [];
// // 		exportBtn.addClass('d-none');

// // 		const filterKeys = Object.keys(filters);

// // 		if (!filterKeys.length) {
// // 			result_area.html(`
// // 				<div class="col-12 text-center">
// // 					<div class="alert alert-warning">⚠️ Please enter at least one search filter.</div>
// // 				</div>
// // 			`);
// // 			return;
// // 		}

// // 		if (filterKeys.length > 1) {
// // 			result_area.html(`
// // 				<div class="col-12 text-center">
// // 					<div class="alert alert-danger">❌ Please use only ONE filter at a time.</div>
// // 				</div>
// // 			`);
// // 			return;
// // 		}

// // 		if (filters.uno || filters.loan_no || filters.policy_no || filters.regn_no || filters.date) {
// // 			frappe.call({
// // 				method: 'car_loan.api.get_customer',
// // 				args: { filters },
// // 				callback: function (res) {
// // 					if (res.message) {
// // 						const customer = res.message;
// // 						const labelMap = {
// // 							urn_our_indication: "URN",
// // 							policy_no: "Policy No",
// // 							loan_no: "Loan No",
// // 							permanent_address: "Permanent Address",
// // 							dt: "Date",
// // 							regn_no: "Regn No"
// // 						};

// // 						const html = Object.entries(customer)
// // 							.filter(([key]) => labelMap[key])
// // 							.map(([key, value]) => `
// // 								<div class="mb-2">
// // 									<div class="detail-label">${labelMap[key]}</div>
// // 									<div class="detail-value">${value || '-'}</div>
// // 								</div>
// // 							`).join('');

// // 						customer_info_area.html(`
// // 							<div class="card shadow-sm p-3 bg-white rounded">
// // 								<h5 class="mb-3">👤 Customer Information</h5>
// // 								${html}
// // 							</div>
// // 						`);
// // 					}
// // 				}
// // 			});
// // 		}


// // 		// === Tracker search with multiple filters ===
// // 		frappe.call({
// // 			method: 'car_loan.car_loan.report.tracker.tracker.execute',
// // 			args: { filters },
// // 			callback: function (r) {
// // 				if (r.message && r.message.length > 1) {
// // 					const data = r.message[1];
// // 					latestTrackerData = data;

// // 					if (data.length) {
// // 						exportBtn.removeClass('d-none');
// // 						const grouped = {};
// // 						data.forEach(row => {
// // 							const type = row.contact_type || "Uncategorized";
// // 							if (!grouped[type]) grouped[type] = [];
// // 							grouped[type].push(row);
// // 						});
// // 						Object.entries(grouped).forEach(([type, trackers], index) => {
// // 						const safeTypeId = type.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
// // 						const isFirstGroup = index === 0;
// // 						const collapseClass = isFirstGroup ? 'show' : '';

// // 						const section = $(`
// // 							<div class="col-12 mb-3">
// // 								<div class="card border-0 shadow-sm">
// // 									<div class="card-header bg-dark text-white font-weight-bold group-toggle" data-target="#group-${safeTypeId}" style="cursor: pointer;">
// // 										<i class="fa fa-folder mr-2"></i>${type}
// // 										<i class="fa fa-chevron-${isFirstGroup ? 'up' : 'down'} float-right"></i>
// // 									</div>
// // 									<div class="card-body row collapse ${collapseClass}" id="group-${safeTypeId}" style="padding-top: 1rem;"></div>
// // 								</div>
// // 							</div>
// // 						`);


// // 							result_area.append(section);

// // 							const groupContainer = section.find('.card-body');

// // 							trackers.forEach(row => {
// // 								const card = $(`
// // 									<div class="col-md-6 col-lg-4 mb-4">
// // 										<div class="card tracker-card shadow-sm">
// // 											<div class="tracker-header clickable" data-tracker="${row.name}">
// // 												<div><i class="fa fa-id-badge mr-2"></i>${row.name}</div>
// // 												<span class="badge badge-light text-dark">${row.contact_type}</span>
// // 											</div>
// // 											<div id="details-${row.name}" class="collapse"></div>
// // 										</div>
// // 									</div>
// // 								`);
// // 								groupContainer.append(card);
// // 							});
// // 						});
// // 						result_area.on('click', '.group-toggle', function () {
// // 							const target = $(this).data('target');
// // 							$(target).collapse('toggle');

// // 							const icon = $(this).find('.fa-chevron-down, .fa-chevron-up');
// // 							icon.toggleClass('fa-chevron-down fa-chevron-up');
// // 						});

// // 				} else {
// // 					result_area.html(`
// // 						<div class="col-12 text-center">
// // 							<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
// // 						</div>
// // 					`);
// // 				}
// // 					} else {
// // 						result_area.html(`
// // 							<div class="col-12 text-center">
// // 								<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
// // 							</div>
// // 						`);
// // 					}
// // 				}
			
// // 		});
// // 	});



// //     // === Expand card for details ===
// //     result_area.on('click', '.tracker-header.clickable', function () {
// //         const tracker_id = $(this).data('tracker');
// //         const details_container = $(`#details-${tracker_id}`);

// //         if (details_container.hasClass('showing')) {
// //             details_container.removeClass('showing').slideUp();
// //             return;
// //         }

// //         $('.collapse.showing').slideUp().removeClass('showing');

// //         frappe.call({
// //             method: 'car_loan.api.get_tracker_by_id',
// //             args: { tracker_id },
// //             callback: function (r) {
// //                 if (r.message) {
// //                     const details = r.message;

// //                     const labelMap = {
// //                         name: "Tracker ID",
// //                         contact_type: "Status",
// //                         remarks: "Remarks",
// //                         contact_no: "Contact Number",
// // 						assigned_to:"Assigned To",
// //                         permanent_address: "Address",
// //                         loan_no: "Loan Number",
// //                         date: "Tracking Date",
// //                         cm_name: "CM Name",
// //                         fast_tag: "PAN / Fast Tag",
// //                         tenure: "Loan Tenure",
// //                         make: "Vehicle Make",
// //                         regn_no: "Registration No",
// //                         url: "Reference URL",
// // 						attach:"Attachment"
// //                     };

// //                     const html = Object.entries(details)
// // 						.filter(([key]) => labelMap[key])
// // 						.map(([key, value]) => {
// // 							const label = labelMap[key];
// // 							let formattedValue = value || '-';

// // 							if (key === "attach" && value) {
// // 								formattedValue = `<a href="${value}" target="_blank" class="detail-value">
// // 													View Attachment
// // 												</a>`;
// // 							}

// // 							return `
// // 								<div class="mb-2">
// // 									<div class="detail-label">${label}</div>
// // 									<div class="detail-value">${formattedValue}</div>
// // 								</div>
// // 							`;
// // 						})
// // 						.join('');

// //                     details_container
// //                         .html(`<div class="card-body bg-light">${html}</div>`)
// //                         .addClass('showing')
// //                         .slideDown();
// //                 } else {
// //                     details_container
// //                         .html('<div class="card-body text-muted">No details found for this entry.</div>')
// //                         .addClass('showing')
// //                         .slideDown();
// //                 }
// //             }
// //         });
		
// //     });
// // 	const customer_info_area = $(`
// // 		<div class="mb-4" id="customer_info_area"></div>
// // 	`).prependTo(page.body);
	

// // 	const exportBtn = $(`
// // 		<button class="btn btn-success ml-2 d-none" id="export_btn">
// // 			<i class="fa fa-download mr-1"></i> Export CSV
// // 		</button>
// // 	`).appendTo(formWrapper.find('.text-right'));
// // 	let latestTrackerData = [];
// // 	$('#export_btn').on('click', function () {
// //     if (!latestTrackerData.length) return;

// //     const headers = [
// //         "Tracker ID", "Status", "Remarks", "Contact Number", "Address",
// //         "Loan Number", "Tracking Date", "CM Name", "PAN / Fast Tag",
// //         "Loan Tenure", "Vehicle Make", "Registration No", "Reference URL"
// //     ];

// //     const keys = [
// //         "name", "contact_type", "remarks", "contact_no", "permanent_address",
// //         "loan_no", "date", "cm_name", "fast_tag", "tenure", "make", "regn_no", "url"
// //     ];

// //     const csvRows = [headers.join(",")];

// //     latestTrackerData.forEach(row => {
// //         const values = keys.map(k => `"${(row[k] || "").replace(/"/g, '""')}"`);
// //         csvRows.push(values.join(","));
// //     });

// //     const csvContent = csvRows.join("\n");
// //     const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
// //     const link = document.createElement("a");
// //     link.href = URL.createObjectURL(blob);
// //     link.download = `tracker_export.csv`;
// //     link.click();
// // });

// // };


// // frappe.pages['tracker-viewer'].on_page_load = function(wrapper) {
// // 	var page = frappe.ui.make_app_page({
// // 		parent: wrapper,
// // 		title: 'Tracker Viewer',
// // 		single_column: true
// // 	});
// // }

// frappe.pages['tracker-viewer'].on_page_load = function (wrapper) {
//     const page = frappe.ui.make_app_page({
//         parent: wrapper,
//         title: '🔍 Tracker Report',
//         single_column: true
//     });

// 	// Load jQuery UI if not already loaded
// if (typeof $.ui === "undefined" || typeof $.ui.autocomplete === "undefined") {
//     frappe.require([
//         "https://code.jquery.com/ui/1.12.1/jquery-ui.min.js",
//         "https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css"
//     ], function () {
//         setupUrnAutocomplete(); // call after it's loaded
//     });
// } else {
//     setupUrnAutocomplete();
// }

//     // === Modern Search UI ===
//     const formWrapper = $(`
// 		<div class="card shadow-sm p-3 mb-4">
// 			<div class="row">
// 				<div class="col-md-2 mb-2">
// 					<input type="text" class="form-control" id="urn_input" placeholder="URN">
// 				</div>
// 				<div class="col-md-2 mb-2">
// 					<input type="text" class="form-control" id="loan_no_input" placeholder="Loan No">
// 				</div>
// 				<div class="col-md-2 mb-2">
// 					<input type="date" class="form-control" id="date_input" placeholder="Date">
// 				</div>
// 				<div class="col-md-3 mb-2">
// 					<input type="text" class="form-control" id="policy_no_input" placeholder="Policy No">
// 				</div>
// 				<div class="col-md-3 mb-2">
// 					<input type="text" class="form-control" id="regn_no_input" placeholder="Regn No">
// 				</div>
// 			</div>
// 			<div class=" text-right mt-2">
// 				<button class="btn btn-gradient px-4 text-white font-weight-bold" id="search_btn">
// 					<i class="fa fa-search mr-2"></i> Search
// 				</button>
// 			</div>
// 		</div>
// 	`).appendTo(page.body);
// 	function setupUrnAutocomplete() {
// 		$("#urn_input").autocomplete({
// 			source: function (request, response) {
// 				frappe.call({
// 					method: "car_loan.api.get_urns",
// 					args: {
// 						text: request.term
// 					},
// 					callback: function (r) {
// 						if (r.message) {
// 							response(r.message);
// 						}
// 					}
// 				});
// 			},
// 			minLength: 2,
// 			delay: 300
// 		});
// 	}
//     const result_area = $('<div class="row" id="tracker_results"></div>').appendTo(page.body);

//     // Gradient button style
//     $('<style>').html(`
//         .btn-gradient {
//             background: #1e1a4b;
//             border: none;
//             border-radius: 0;
//         }
//         .tracker-card {
//             border-radius: 12px;
//             overflow: hidden;
//             transition: transform 0.1s ease, box-shadow 0.2s ease;
//         }
//         .tracker-card:hover {
//             transform: translateY(-4px);
//             box-shadow: 0 6px 18px rgba(0,0,0,0.1);
//         }
//         .tracker-header {
//             background: #1e1a4b;
//             padding: 12px 16px;
//             color: #fff;
//             font-size: 15px;
//             font-weight: 600;
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             cursor: pointer;
//         }
//         .tracker-header .badge {
//             font-size: 0.75rem;
//         }
//         .card-body {
//             font-size: 14px;
//             line-height: 1.5;
//         }
//         .detail-label {
//             font-size: 12px;
//             color: #6c757d;
//         }
//         .detail-value {
//             font-size: 14px;
//             font-weight: 600;
//         }
//     `).appendTo("head");
// 	$('<style>').html(`
// 		.layout-main-section {
// 			padding: 10px !important;
// 		}
// 	`).appendTo("head");
			
// 	$('<style>').html(`
// 		.bg-dark {
// 			background-color: #00b2ffb0 !important; /* Your custom color */
// 			color: #fff !important; /* Optional: ensure text remains readable */
// 		}
// 	`).appendTo("head");

// 	$('<style>').html(`
// 	.group-toggle .badge {
// 			font-size: 0.75rem !important;
// 			background-color: #ffc107;
// 			color: #212529;
// 		}
// 	`).appendTo("head");
// 	$('<style>').html(`
// 		.badge {
// 			padding: 6px 10px;
// 			font-size: 0.75rem;
// 			border-radius: 12px;
// 			font-weight: 500;
// 		}
// 	`).appendTo("head");
//     $('<style>').html(`
// 	.card.border-left {
// 		border-left-width: 5px !important;
// 	}
// 	.detail-label, .detail-value {
// 		font-size: 15px;
// 	}
// `).appendTo("head");

// 	let grandCustomerTotal = 0;
//     $('#search_btn').on('click', function () {
// 		const filters = {};

// 		const urn = $('#urn_input').val().trim();
// 		const loan_no = $('#loan_no_input').val().trim();
// 		const date = $('#date_input').val();
// 		const policy_no = $('#policy_no_input').val().trim();
// 		const regn_no = $('#regn_no_input').val().trim();

// 		if (urn) filters["uno"] = urn;
// 		if (loan_no) filters["loan_no"] = loan_no;
// 		if (date) filters["date"] = date;
// 		if (policy_no) filters["policy_no"] = policy_no;
// 		if (regn_no) filters["regn_no"] = regn_no;

// 		result_area.empty();
// 		customer_info_area.empty();
// 		latestTrackerData = [];
// 		exportBtn.addClass('d-none');

// 		const filterKeys = Object.keys(filters);

// 		if (!filterKeys.length) {
// 			result_area.html(`
// 				<div class="col-12 text-center">
// 					<div class="alert alert-warning">⚠️ Please enter at least one search filter.</div>
// 				</div>
// 			`);
// 			return;
// 		}

// 		if (filterKeys.length > 1) {
// 			result_area.html(`
// 				<div class="col-12 text-center">
// 					<div class="alert alert-danger">❌ Please use only ONE filter at a time.</div>
// 				</div>
// 			`);
// 			return;
// 		}

// 		if (filters.uno || filters.loan_no || filters.policy_no || filters.regn_no || filters.date) {
// 			frappe.call({
// 				method: 'car_loan.api.get_customer',
// 				args: { filters },
// 				callback: function (res) {
// 					if (res.message) {
// 						const customer = res.message;
// 						const labelMap = {
// 							urn_our_indication: "URN",
// 							policy_no: "Policy No",
// 							loan_no: "Loan No",
// 							permanent_address: "Permanent Address",
// 							dt: "Date",
// 							regn_no: "Regn No"
// 						};

// 						const html = Object.entries(customer)
// 							.filter(([key]) => labelMap[key])
// 							.map(([key, value]) => `
// 								<div class="mb-2">
// 									<div class="detail-label">${labelMap[key]}</div>
// 									<div class="detail-value">${value || '-'}</div>
// 								</div>
// 							`).join('');

// 						const urn = customer.urn_our_indication;

// 						if (urn) {
// 							frappe.call({
// 							method: 'car_loan.api.status_tracking_exists', 
// 							args: { urn },
// 							callback: function (existRes) {
// 								if (existRes.message) {
// 									frappe.call({
// 										method: 'frappe.client.get',
// 										args: {
// 											doctype: 'Status Tracking',
// 											name: urn
// 										},
// 										callback: function (trackerRes) {
// 											let statusHTML = '';
// 											if (trackerRes.message && trackerRes.message.status) {
// 												const status = trackerRes.message.status;

// 												const statusColorMap = {
// 													"Asset Seen": "blue",
// 													"Asset Not Seen": "cyan",
// 													"Met 3rd Party": "gray",
// 													"Met Customer": "green",
// 													"Workable": "pink",
// 													"Non-Workable": "purple",
// 													"Add Non Traceable": "red"
// 												};
// 												const color = statusColorMap[status] || "gray";
// 												const title = status || "No Status";
// 												statusHTML = `
// 													<div class="mb-2">
// 														<div class="detail-value">
// 															<span class="badge" style="background-color: ${color}; color: white;">
// 																${title}
// 															</span>
// 														</div>
// 													</div>
// 												`;
// 											}
// 											customer_info_area.html(`
// 											<div class="card shadow-sm p-3 bg-white rounded">
// 												<div class="d-flex justify-content-between align-items-center mb-3">
// 													<h5 class="mb-0">👤 Customer Information</h5>
// 													${statusHTML}
// 												</div>
// 												${html}
// 												<div class="mb-2">
// 													<div class="detail-label">Total Amount</div>
// 													<div class="detail-value">
// 														₹ ${grandCustomerTotal.toLocaleString('en-IN', {
// 															maximumFractionDigits: 2,
// 															minimumFractionDigits: 2
// 														})}
// 													</div>
// 												</div>
// 											</div>
// 										`);
// 										}
// 									});
// 								} else {
// 									customer_info_area.html(`
// 										<div class="card shadow-sm p-3 bg-white rounded">
// 											<h5 class="mb-3">👤 Customer Information</h5>
// 											${html}
// 											<div class="mb-2">
// 												<div class="detail-label">Total Amount</div>
// 												<div class="detail-value">
// 													₹ ${grandCustomerTotal.toLocaleString('en-IN', {
// 														maximumFractionDigits: 2,
// 														minimumFractionDigits: 2
// 													})}
// 												</div>
// 											</div>
// 										</div>
// 									`);
// 								}
// 							}
// 						});
// 						} 
// 						else {
// 							customer_info_area.html(`
// 								<div class="card shadow-sm p-3 bg-white rounded">
// 									<h5 class="mb-3">👤 Customer Information</h5>
// 									${html}
// 									<div class="mb-2">
// 										<div class="detail-label">Total Amount</div>
// 										<div class="detail-value">
// 											₹ ${grandCustomerTotal.toLocaleString('en-IN', {
// 												maximumFractionDigits: 2,
// 												minimumFractionDigits: 2
// 											})}
// 										</div>
// 									</div>
// 								</div>
// 							`);
// 						}
// 					}
// 				}
// 			});
// 		}


// 		// === Tracker search with multiple filters ===
// 		frappe.call({
// 			method: 'car_loan.car_loan.report.tracker.tracker.execute',
// 			args: { filters },
// 			callback: function (r) {
// 				if (r.message && r.message.length > 1) {
// 					const data = r.message[1];
// 					latestTrackerData = data;
// 					let totalAmount = 0;
// 					data.forEach(row => {
// 						totalAmount += parseFloat(row.amount || 0);
// 					});
// 					grandCustomerTotal = totalAmount;
// 					if (data.length) {
// 						exportBtn.removeClass('d-none');
// 						const grouped = {};
// 						data.forEach(row => {
// 							const type = row.contact_type || "Uncategorized";
// 							if (!grouped[type]) grouped[type] = [];
// 							grouped[type].push(row);
// 						});
// 						Object.entries(grouped).forEach(([type, trackers], index) => {
// 						const safeTypeId = type.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
// 						const isFirstGroup = index === 0;
// 						const collapseClass = isFirstGroup ? 'show' : '';

// 						const totalAmount = trackers.reduce((sum, row) => {
// 							const amt = parseFloat(row.amount) || 0;
// 							return sum + amt;
// 						}, 0);

// 						const totalFormatted = totalAmount.toLocaleString('en-IN', {
// 							style: 'currency',
// 							currency: 'INR',
// 							maximumFractionDigits: 2
// 						});
// 							const section = $(`
// 							<div class="col-12 mb-3">
// 								<div class="card border-0 shadow-sm">
// 									<div class="card-header bg-dark text-white font-weight-bold group-toggle d-flex justify-content-between align-items-center" data-target="#group-${safeTypeId}" style="cursor: pointer;">
// 										<div>
// 											<i class="fa fa-folder mr-2"></i>${type}
// 										</div>
// 										<div class="d-flex align-items-center">
// 											<span class="badge badge-light text-dark mr-3">${totalFormatted}</span>
// 											<i class="fa fa-chevron-${isFirstGroup ? 'up' : 'down'}"></i>
// 										</div>
// 									</div>
// 									<div class="card-body row collapse ${collapseClass}" id="group-${safeTypeId}" style="padding-top: 1rem;"></div>
// 								</div>
// 							</div>
// 						`);

// 							result_area.append(section);

// 							const groupContainer = section.find('.card-body');

// 							trackers.forEach(row => {
// 								const card = $(`
// 									<div class="col-md-6 col-lg-4 mb-4">
// 										<div class="card tracker-card shadow-sm">
// 											<div class="tracker-header clickable" data-tracker="${row.name}">
// 												<div><i class="fa fa-id-badge mr-2"></i>${row.name}</div>
// 												<span class="badge badge-light text-dark">${row.contact_type}</span>
// 											</div>
// 											<div id="details-${row.name}" class="collapse"></div>
// 										</div>
// 									</div>
// 								`);
// 								groupContainer.append(card);
// 							});
// 						});
// 						result_area.on('click', '.group-toggle', function () {
// 							const $header = $(this);
// 							const targetSelector = $header.data('target');
// 							const $target = $(targetSelector);

// 							// Toggle collapse
// 							$target.collapse('toggle');

// 							// Save reference to header in collapse data
// 							$target.data('header-icon', $header.find('.fa'));
// 						});
// 						result_area.on('shown.bs.collapse', '.collapse', function () {
// 							const $icon = $(this).data('header-icon');
// 							if ($icon) {
// 								$icon.removeClass('fa-chevron-down').addClass('fa-chevron-up');
// 							}
// 						});

// 						result_area.on('hidden.bs.collapse', '.collapse', function () {
// 							const $icon = $(this).data('header-icon');
// 							if ($icon) {
// 								$icon.removeClass('fa-chevron-up').addClass('fa-chevron-down');
// 							}
// 						});

// 				} else {
// 					result_area.html(`
// 						<div class="col-12 text-center">
// 							<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
// 						</div>
// 					`);
// 				}
// 					} else {
// 						result_area.html(`
// 							<div class="col-12 text-center">
// 								<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
// 							</div>
// 						`);
// 					}
// 				}
			
// 		});
// 	});



//     // === Expand card for details ===
//     result_area.on('click', '.tracker-header.clickable', function () {
//         const tracker_id = $(this).data('tracker');
//         const details_container = $(`#details-${tracker_id}`);

//         if (details_container.hasClass('showing')) {
//             details_container.removeClass('showing').slideUp();
//             return;
//         }

//         $('.collapse.showing').slideUp().removeClass('showing');

//         frappe.call({
//             method: 'car_loan.api.get_tracker_by_id',
//             args: { tracker_id },
//             callback: function (r) {
//                 if (r.message) {
//                     const details = r.message;

//                     const labelMap = {
//                         name: "Tracker ID",
//                         contact_type: "Status",
//                         remarks: "Remarks",
//                         contact_no: "Contact Number",
// 						assigned_to:"Assigned To",
//                         permanent_address: "Address",
//                         loan_no: "Loan Number",
//                         date: "Tracking Date",
//                         cm_name: "CM Name",
//                         fast_tag: "PAN / Fast Tag",
//                         tenure: "Loan Tenure",
//                         make: "Vehicle Make",
//                         regn_no: "Registration No",
//                         url: "Reference URL",
// 						attach:"Attachment",
// 						amount:"Amount(₹)"
//                     };

//                     const html = Object.entries(details)
// 						.filter(([key]) => labelMap[key])
// 						.map(([key, value]) => {
// 							const label = labelMap[key];
// 							let formattedValue = value || '-';

// 							if (key === "attach" && value) {
// 								formattedValue = `<a href="${value}" target="_blank" class="detail-value">
// 													View Attachment
// 												</a>`;
// 							}

// 							return `
// 								<div class="mb-2">
// 									<div class="detail-label">${label}</div>
// 									<div class="detail-value">${formattedValue}</div>
// 								</div>
// 							`;
// 						})
// 						.join('');

//                     details_container
//                         .html(`<div class="card-body bg-light">${html}</div>`)
//                         .addClass('showing')
//                         .slideDown();
//                 } else {
//                     details_container
//                         .html('<div class="card-body text-muted">No details found for this entry.</div>')
//                         .addClass('showing')
//                         .slideDown();
//                 }
//             }
//         });
		
//     });
// 	const customer_info_area = $(`
// 		<div class="mb-4" id="customer_info_area"></div>
// 	`).prependTo(page.body);
	

// 	const exportBtn = $(`
// 		<button class="btn btn-success ml-2 d-none" id="export_btn">
// 			<i class="fa fa-download mr-1"></i> Export CSV
// 		</button>
// 	`).appendTo(formWrapper.find('.text-right'));
// 	let latestTrackerData = [];
// 	$('#export_btn').on('click', function () {
//     if (!latestTrackerData.length) return;

//     const headers = [
//         "Tracker ID", "Status", "Remarks", "Contact Number", "Address",
//         "Loan Number", "Tracking Date", "CM Name", "PAN / Fast Tag",
//         "Loan Tenure", "Vehicle Make", "Registration No", "Reference URL"
//     ];

//     const keys = [
//         "name", "contact_type", "remarks", "contact_no", "permanent_address",
//         "loan_no", "date", "cm_name", "fast_tag", "tenure", "make", "regn_no", "url"
//     ];

//     const csvRows = [headers.join(",")];

//     latestTrackerData.forEach(row => {
//         const values = keys.map(k => `"${(row[k] || "").replace(/"/g, '""')}"`);
//         csvRows.push(values.join(","));
//     });

//     const csvContent = csvRows.join("\n");
//     const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//     const link = document.createElement("a");
//     link.href = URL.createObjectURL(blob);
//     link.download = `tracker_export.csv`;
//     link.click();
// });

// };



// frappe.pages['tracker-viewer'].on_page_load = function(wrapper) {
// 	var page = frappe.ui.make_app_page({
// 		parent: wrapper,
// 		title: 'Tracker Viewer',
// 		single_column: true
// 	});
// }

frappe.pages['tracker-viewer'].on_page_load = function (wrapper) {
    const page = frappe.ui.make_app_page({
        parent: wrapper,
        title: '🔍 Tracker Report',
        single_column: true
    });

	// Load jQuery UI if not already loaded
if (typeof $.ui === "undefined" || typeof $.ui.autocomplete === "undefined") {
    frappe.require([
        "https://code.jquery.com/ui/1.12.1/jquery-ui.min.js",
        "https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css"
    ], function () {
        setupUrnAutocomplete(); // call after it's loaded
    });
} else {
    setupUrnAutocomplete();
}

    // === Modern Search UI ===
    const formWrapper = $(`
		<div class="card shadow-sm p-3 mb-4">
			<div class="row">
				<div class="col-md-2 mb-2">
					<input type="text" class="form-control" id="urn_input" placeholder="URN">
				</div>
				<div class="col-md-2 mb-2">
					<input type="text" class="form-control" id="loan_no_input" placeholder="Loan No">
				</div>
				<div class="col-md-2 mb-2">
					<input type="date" class="form-control" id="date_input" placeholder="Date">
				</div>
				<div class="col-md-3 mb-2">
					<input type="text" class="form-control" id="policy_no_input" placeholder="Policy No">
				</div>
				<div class="col-md-3 mb-2">
					<input type="text" class="form-control" id="regn_no_input" placeholder="Regn No">
				</div>
			</div>
			<div class=" text-right mt-2">
				<button class="btn btn-gradient px-4 text-white font-weight-bold" id="search_btn">
					<i class="fa fa-search mr-2"></i> Search
				</button>
			</div>
		</div>
	`).appendTo(page.body);
	function setupUrnAutocomplete() {
		$("#urn_input").autocomplete({
			source: function (request, response) {
				frappe.call({
					method: "car_loan.api.get_urns",
					args: {
						text: request.term
					},
					callback: function (r) {
						if (r.message) {
							response(r.message);
						}
					}
				});
			},
			minLength: 2,
			delay: 300
		});
	}
    const result_area = $('<div class="row" id="tracker_results"></div>').appendTo(page.body);

    // Gradient button style
    $('<style>').html(`
        .btn-gradient {
            background: #1e1a4b;
            border: none;
            border-radius: 0;
        }
        .tracker-card {
            border-radius: 12px;
            overflow: hidden;
            transition: transform 0.1s ease, box-shadow 0.2s ease;
        }
        .tracker-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 6px 18px rgba(0,0,0,0.1);
        }
        .tracker-header {
            background: #1e1a4b;
            padding: 12px 16px;
            color: #fff;
            font-size: 15px;
            font-weight: 600;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
        }
        .tracker-header .badge {
            font-size: 0.75rem;
        }
        .card-body {
            font-size: 14px;
            line-height: 1.5;
        }
        .detail-label {
            font-size: 12px;
            color: #6c757d;
        }
        .detail-value {
            font-size: 14px;
            font-weight: 600;
        }
    `).appendTo("head");
	$('<style>').html(`
		.layout-main-section {
			padding: 10px !important;
		}
	`).appendTo("head");
			
	$('<style>').html(`
		.bg-dark {
			background-color: #00b2ffb0 !important; /* Your custom color */
			color: #fff !important; /* Optional: ensure text remains readable */
		}
	`).appendTo("head");

	$('<style>').html(`
	.group-toggle .badge {
			font-size: 0.75rem !important;
			background-color: #ffc107;
			color: #212529;
		}
	`).appendTo("head");
	$('<style>').html(`
		.badge {
			padding: 6px 10px;
			font-size: 0.75rem;
			border-radius: 12px;
			font-weight: 500;
		}
	`).appendTo("head");
    $('<style>').html(`
	.card.border-left {
		border-left-width: 5px !important;
	}
	.detail-label, .detail-value {
		font-size: 15px;
	}
`).appendTo("head");
	let urn_name= "";
	let grandCustomerTotal = 0;
    $('#search_btn').on('click', function () {
		const filters = {};

		const urn = $('#urn_input').val().trim();
		const loan_no = $('#loan_no_input').val().trim();
		const date = $('#date_input').val();
		const policy_no = $('#policy_no_input').val().trim();
		const regn_no = $('#regn_no_input').val().trim();

		if (urn) filters["uno"] = urn;
		if (loan_no) filters["loan_no"] = loan_no;
		if (date) filters["date"] = date;
		if (policy_no) filters["policy_no"] = policy_no;
		if (regn_no) filters["regn_no"] = regn_no;

		result_area.empty();
		customer_info_area.empty();
		latestTrackerData = [];
		exportBtn.addClass('d-none');

		const filterKeys = Object.keys(filters);

		if (!filterKeys.length) {
			result_area.html(`
				<div class="col-12 text-center">
					<div class="alert alert-warning">⚠️ Please enter at least one search filter.</div>
				</div>
			`);
			return;
		}

		if (filterKeys.length > 1) {
			result_area.html(`
				<div class="col-12 text-center">
					<div class="alert alert-danger">❌ Please use only ONE filter at a time.</div>
				</div>
			`);
			return;
		}

		if (filters.uno || filters.loan_no || filters.policy_no || filters.regn_no || filters.date) {
			frappe.call({
				method: 'car_loan.api.get_customer',
				args: { filters },
				callback: function (res) {
					if (res.message) {
						const customer = res.message;
						const labelMap = {
							urn_our_indication: "URN",
							policy_no: "Policy No",
							loan_no: "Loan No",
							permanent_address: "Permanent Address",
							dt: "Date",
							regn_no: "Regn No"
						};

						const html = Object.entries(customer)
							.filter(([key]) => labelMap[key])
							.map(([key, value]) => `
								<div class="mb-2">
									<div class="detail-label">${labelMap[key]}</div>
									<div class="detail-value">${value || '-'}</div>
								</div>
							`).join('');

						const urn = customer.urn_our_indication;
						urn_name = customer.urn_our_indication;
						if (urn) {
							frappe.call({
							method: 'car_loan.api.status_tracking_exists', 
							args: { urn },
							callback: function (existRes) {
								if (existRes.message) {
									frappe.call({
										method: 'frappe.client.get',
										args: {
											doctype: 'Status Tracking',
											name: urn
										},
										callback: function (trackerRes) {
											let statusHTML = '';
											if (trackerRes.message && trackerRes.message.status) {
												const status = trackerRes.message.status;

												const statusColorMap = {
													"Asset Seen": "blue",
													"Asset Not Seen": "cyan",
													"Met 3rd Party": "gray",
													"Met Customer": "green",
													"Workable": "pink",
													"Non-Workable": "purple",
													"Add Non Traceable": "red"
												};
												const color = statusColorMap[status] || "gray";
												const title = status || "No Status";
												statusHTML = `
													<div class="mb-2">
														<div class="detail-value">
															<span class="badge" style="background-color: ${color}; color: white;">
																${title}
															</span>
														</div>
													</div>
												`;
											}
											customer_info_area.html(`
											<div class="card shadow-sm p-3 bg-white rounded">
												<div class="d-flex justify-content-between align-items-center mb-3">
													<h5 class="mb-0">👤 Customer Information</h5>
													${statusHTML}
												</div>
												${html}
												<div class="mb-2">
													<div class="detail-label">Total Amount</div>
													<div class="detail-value">
														₹ ${grandCustomerTotal.toLocaleString('en-IN', {
															maximumFractionDigits: 2,
															minimumFractionDigits: 2
														})}
													</div>
												</div>
											</div>
										`);
										}
									});
								} else {
									customer_info_area.html(`
										<div class="card shadow-sm p-3 bg-white rounded">
											<h5 class="mb-3">👤 Customer Information</h5>
											${html}
											<div class="mb-2">
												<div class="detail-label">Total Amount</div>
												<div class="detail-value">
													₹ ${grandCustomerTotal.toLocaleString('en-IN', {
														maximumFractionDigits: 2,
														minimumFractionDigits: 2
													})}
												</div>
											</div>
										</div>
									`);
								}
							}
						});
						} 
						else {
							customer_info_area.html(`
								<div class="card shadow-sm p-3 bg-white rounded">
									<h5 class="mb-3">👤 Customer Information</h5>
									${html}
									<div class="mb-2">
										<div class="detail-label">Total Amount</div>
										<div class="detail-value">
											₹ ${grandCustomerTotal.toLocaleString('en-IN', {
												maximumFractionDigits: 2,
												minimumFractionDigits: 2
											})}
										</div>
									</div>
								</div>
							`);
						}
					}
				}
			});
		}


		// === Tracker search with multiple filters ===
		frappe.call({
			method: 'car_loan.car_loan.report.tracker.tracker.execute',
			args: { filters },
			callback: function (r) {
				if (r.message && r.message.length > 1) {
					const data = r.message[1];
					latestTrackerData = data;
					let totalAmount = 0;
					data.forEach(row => {
						totalAmount += parseFloat(row.amount || 0);
					});
					grandCustomerTotal = totalAmount;
					if (data.length) {
						exportBtn.removeClass('d-none');
						const grouped = {};
						data.forEach(row => {
							const type = row.contact_type || "Uncategorized";
							if (!grouped[type]) grouped[type] = [];
							grouped[type].push(row);
						});
						Object.entries(grouped).forEach(([type, trackers], index) => {
						const safeTypeId = type.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
						const isFirstGroup = index === 0;
						const collapseClass = isFirstGroup ? 'show' : '';

						const totalAmount = trackers.reduce((sum, row) => {
							const amt = parseFloat(row.amount) || 0;
							return sum + amt;
						}, 0);

						const totalFormatted = totalAmount.toLocaleString('en-IN', {
							style: 'currency',
							currency: 'INR',
							maximumFractionDigits: 2
						});
							const section = $(`
							<div class="col-12 mb-3">
								<div class="card border-0 shadow-sm">
									<div class="card-header bg-dark text-white font-weight-bold group-toggle d-flex justify-content-between align-items-center" data-target="#group-${safeTypeId}" style="cursor: pointer;">
										<div>
											<i class="fa fa-folder mr-2"></i>${type}
										</div>
										<div class="d-flex align-items-center">
											<span class="badge badge-light text-dark mr-3">${totalFormatted}</span>
											<i class="fa fa-chevron-${isFirstGroup ? 'up' : 'down'}"></i>
										</div>
									</div>
									<div class="card-body row collapse ${collapseClass}" id="group-${safeTypeId}" style="padding-top: 1rem;"></div>
								</div>
							</div>
						`);

							result_area.append(section);

							const groupContainer = section.find('.card-body');

							trackers.forEach(row => {
								const card = $(`
									<div class="col-md-6 col-lg-4 mb-4">
										<div class="card tracker-card shadow-sm">
											<div class="tracker-header clickable" data-tracker="${row.name}">
												<div><i class="fa fa-id-badge mr-2"></i>${row.name}</div>
												<span class="badge badge-light text-dark">${row.contact_type}</span>
											</div>
											<div id="details-${row.name}" class="collapse"></div>
										</div>
									</div>
								`);
								groupContainer.append(card);
							});
						});
						result_area.on('click', '.group-toggle', function () {
							const $header = $(this);
							const targetSelector = $header.data('target');
							const $target = $(targetSelector);

							// Toggle collapse
							$target.collapse('toggle');

							// Save reference to header in collapse data
							$target.data('header-icon', $header.find('.fa'));
						});
						result_area.on('shown.bs.collapse', '.collapse', function () {
							const $icon = $(this).data('header-icon');
							if ($icon) {
								$icon.removeClass('fa-chevron-down').addClass('fa-chevron-up');
							}
						});

						result_area.on('hidden.bs.collapse', '.collapse', function () {
							const $icon = $(this).data('header-icon');
							if ($icon) {
								$icon.removeClass('fa-chevron-up').addClass('fa-chevron-down');
							}
						});

				} else {
					result_area.html(`
						<div class="col-12 text-center">
							<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
						</div>
					`);
				}
					} else {
						result_area.html(`
							<div class="col-12 text-center">
								<div class="alert alert-info">ℹ️ No trackers found for the applied filters.</div>
							</div>
						`);
					}
				}
			
		});
	});



    // === Expand card for details ===
    result_area.on('click', '.tracker-header.clickable', function () {
        const tracker_id = $(this).data('tracker');
        const details_container = $(`#details-${tracker_id}`);

        if (details_container.hasClass('showing')) {
            details_container.removeClass('showing').slideUp();
            return;
        }

        $('.collapse.showing').slideUp().removeClass('showing');

        frappe.call({
            method: 'car_loan.api.get_tracker_by_id',
            args: { tracker_id },
            callback: function (r) {
                if (r.message) {
                    const details = r.message;

                    const labelMap = {
                        name: "Tracker ID",
                        contact_type: "Status",
                        remarks: "Remarks",
                        contact_no: "Contact Number",
						assigned_to:"Assigned To",
                        permanent_address: "Address",
                        loan_no: "Loan Number",
                        date: "Tracking Date",
                        cm_name: "CM Name",
                        fast_tag: "PAN / Fast Tag",
                        tenure: "Loan Tenure",
                        make: "Vehicle Make",
                        regn_no: "Registration No",
                        url: "Reference URL",
						attach:"Attachment",
						amount:"Amount(₹)"
                    };

                    const html = Object.entries(details)
						.filter(([key]) => labelMap[key])
						.map(([key, value]) => {
							const label = labelMap[key];
							let formattedValue = value || '-';

							if (key === "attach" && value) {
								formattedValue = `<a href="${value}" target="_blank" class="detail-value">
													View Attachment
												</a>`;
							}

							return `
								<div class="mb-2">
									<div class="detail-label">${label}</div>
									<div class="detail-value">${formattedValue}</div>
								</div>
							`;
						})
						.join('');

                    details_container
                        .html(`<div class="card-body bg-light">${html}</div>`)
                        .addClass('showing')
                        .slideDown();
                } else {
                    details_container
                        .html('<div class="card-body text-muted">No details found for this entry.</div>')
                        .addClass('showing')
                        .slideDown();
                }
            }
        });
		
    });
	const customer_info_area = $(`
		<div class="mb-4" id="customer_info_area"></div>
	`).prependTo(page.body);
	

	const exportBtn = $(`
		<button class="btn btn-success ml-2 d-none" id="export_btn">
			<i class="fa fa-download mr-1"></i> Export CSV
		</button>
	`).appendTo(formWrapper.find('.text-right'));
	let latestTrackerData = [];
	$('#export_btn').on('click', function () {
    if (!latestTrackerData.length) return;

    const headers = [
        "Tracker ID", "Status", "Remarks", "Contact Number", "Address",
        "Loan Number", "Tracking Date", "CM Name", "PAN / Fast Tag",
        "Loan Tenure", "Vehicle Make", "Registration No", "Reference URL"
    ];

    const keys = [
        "name", "contact_type", "remarks", "contact_no", "permanent_address",
        "loan_no", "date", "cm_name", "fast_tag", "tenure", "make", "regn_no", "url"
    ];

    const csvRows = [headers.join(",")];

    latestTrackerData.forEach(row => {
        const values = keys.map(k => `"${(row[k] || "").replace(/"/g, '""')}"`);
        csvRows.push(values.join(","));
    });

    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Tracker-${urn_name}.csv`;
    link.click();
});

};
