

# # import frappe
# # # from frappe.model.document import Document

# # @frappe.whitelist(allow_guest=True)
# # def validate_tracker(self):
# #     for row in self.comments:
# #         if "Tracker" in frappe.get_roles(frappe.session.user):
# #             if frappe.db.exists("Remarks Child", row.name):
# #                 original_row = frappe.get_doc("Remarks Child", row.name)
# #                 if row.contact_type != original_row.contact_type:
# #                    #frappe.throw(("You cannot edit existing remarks (Row {0}).").format(row.idx))
# #                     frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
# #                     return frappe.response
# #                 if row.commends != original_row.commends:
# #                     frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
# #                     return frappe.response
# #                 if row.attach != original_row.attach:
# #                     frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
# #                     return frappe.response
# #         elif "admin" in frappe.get_roles(frappe.session.user):
# #             pass
# #         else:
# #             frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
# #                     return frappe.response






 
# import frappe
# # from frappe.model.document import Document
 
# @frappe.whitelist(allow_guest=True)
# def validate_tracker(self):
#     for row in self.comments:
#         if "Tracker" in frappe.get_roles(frappe.session.user):
#             if frappe.db.exists("Remarks Child", row.name):
#                 original_row = frappe.get_doc("Remarks Child", row.name)
#                 if row.contact_type != original_row.contact_type:
#                    #frappe.throw(("You cannot edit existing remarks (Row {0}).").format(row.idx))
#                     frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
#                     return frappe.response
#                 if row.commends != original_row.commends:
#                     frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
#                     return frappe.response
#                 if row.attach != original_row.attach:
#                     frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
#                     return frappe.response
#         elif "admin" in frappe.get_roles(frappe.session.user):
#             pass
#         else:
#             frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
#             return frappe.response
        
# @frappe.whitelist(allow_guest=True)
# def get_tracker_by_id(tracker_id):
#     if not tracker_id:
#         return {}
 
#     doc = frappe.get_doc("Tracker", tracker_id)
 
#     return {
#         "name": doc.name,
#         "contact_type": doc.contact_type,
#         "remarks": doc.remarks,
#         "contact_no": doc.contact_no,
#         "permanent_address": doc.permanent_address,
#         "loan_no": doc.loan_no,
#         "date": doc.date,
#         "assigned_to":doc.assigned_to,
#         "attach":doc.attach
#     }
    
# @frappe.whitelist()
# def get_customer(filters):
#     """Fetch one customer by urn OR (regn_no / policy_no / loan_no / date)."""
#     if isinstance(filters, str):
#         import json
#         filters = json.loads(filters)
 
#     if not filters:
#         return None
 
#     conditions = []
#     values = {}
 
#     if filters.get("uno"):
#         conditions.append("c.urn_our_indication = %(urn)s")
#         values["urn"] = filters["uno"]
 
#     if filters.get("regn_no"):
#         conditions.append("c.regn_no = %(regn_no)s")
#         values["regn_no"] = filters["regn_no"]
 
#     if filters.get("policy_no"):
#         conditions.append("c.policy_no = %(policy_no)s")
#         values["policy_no"] = filters["policy_no"]
 
#     if filters.get("loan_no"):
#         conditions.append("c.loan_no = %(loan_no)s")
#         values["loan_no"] = filters["loan_no"]
 
#     if filters.get("date"):
#         conditions.append("DATE(c.dt) = %(date)s")
#         values["date"] = filters["date"].split("T")[0]
 
#     if not conditions:
#         return None
 
#     query = f"""
#         SELECT
#             c.name, c.urn_our_indication, c.policy_no, c.loan_no,
#             c.permanent_address, c.dt, c.regn_no
#         FROM `tabCustomer Information` c
#         WHERE {" AND ".join(conditions)}
#         LIMIT 1
#     """
#     return frappe.db.sql(query, values, as_dict=True)[0] if frappe.db.sql(query, values, as_dict=True) else None
 
 
 
 
# @frappe.whitelist()
# def get_urns(text):
#     if not text:
#         return []

#     urns = frappe.db.get_all(
#         "Customer Information",  # Replace with the Doctype that has URNs
#         filters=[["urn_our_indication", "like", f"%{text}%"]],
#         fields=["urn_our_indication"],
#         distinct=True,
#         limit=10,
#         order_by="modified desc"
#     )
#     return [d["urn_our_indication"] for d in urns if d.get("urn_our_indication")]






import frappe
# from frappe.model.document import Document
 
@frappe.whitelist(allow_guest=True)
def validate_tracker(self):
    for row in self.comments:
        if "Tracker" in frappe.get_roles(frappe.session.user):
            if frappe.db.exists("Remarks Child", row.name):
                original_row = frappe.get_doc("Remarks Child", row.name)
                if row.contact_type != original_row.contact_type:
                   #frappe.throw(("You cannot edit existing remarks (Row {0}).").format(row.idx))
                    frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
                    return frappe.response
                if row.commends != original_row.commends:
                    frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
                    return frappe.response
                if row.attach != original_row.attach:
                    frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
                    return frappe.response
        elif "admin" in frappe.get_roles(frappe.session.user):
            pass
        else:
            frappe.response["message"] = ("You cannot edit existing remarks (Row {0}).").format(row.idx)
            return frappe.response
        
@frappe.whitelist(allow_guest=True)
def get_tracker_by_id(tracker_id):
    if not tracker_id:
        return {}
 
    doc = frappe.get_doc("Tracker", tracker_id)
 
    return {
        "name": doc.name,
        "contact_type": doc.contact_type,
        "remarks": doc.remarks,
        "contact_no": doc.contact_no,
        "permanent_address": doc.permanent_address,
        "loan_no": doc.loan_no,
        "date": doc.date,
        "assigned_to":doc.assigned_to,
        "attach":doc.attach,
        "amount":doc.amount,
    }
    
@frappe.whitelist()
def get_customer(filters):
    """Fetch one customer by urn OR (regn_no / policy_no / loan_no / date)."""
    if isinstance(filters, str):
        import json
        filters = json.loads(filters)
 
    if not filters:
        return None
 
    conditions = []
    values = {}
 
    if filters.get("uno"):
        conditions.append("c.urn_our_indication = %(urn)s")
        values["urn"] = filters["uno"]
 
    if filters.get("regn_no"):
        conditions.append("c.regn_no = %(regn_no)s")
        values["regn_no"] = filters["regn_no"]
 
    if filters.get("policy_no"):
        conditions.append("c.policy_no = %(policy_no)s")
        values["policy_no"] = filters["policy_no"]
 
    if filters.get("loan_no"):
        conditions.append("c.loan_no = %(loan_no)s")
        values["loan_no"] = filters["loan_no"]
 
    if filters.get("date"):
        conditions.append("DATE(c.dt) = %(date)s")
        values["date"] = filters["date"].split("T")[0]
 
    if not conditions:
        return None
 
    query = f"""
        SELECT
            c.name, c.urn_our_indication, c.policy_no, c.loan_no,
            c.permanent_address, c.dt, c.regn_no
        FROM `tabCustomer Information` c
        WHERE {" AND ".join(conditions)}
        LIMIT 1
    """
    return frappe.db.sql(query, values, as_dict=True)[0] if frappe.db.sql(query, values, as_dict=True) else None
 
 
 
 
@frappe.whitelist()
def get_urns(text):
    if not text:
        return []
 
    urns = frappe.db.get_all(
        "Customer Information",  # Replace with the Doctype that has URNs
        filters=[["urn_our_indication", "like", f"%{text}%"]],
        fields=["urn_our_indication"],
        distinct=True,
        limit=10,
        order_by="modified desc"
    )
    return [d["urn_our_indication"] for d in urns if d.get("urn_our_indication")]
 
@frappe.whitelist()
def status_tracking_exists(urn):
    docname = frappe.db.exists("Status Tracking", {"name": urn})
    return bool(docname)