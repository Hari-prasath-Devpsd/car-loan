# # Copyright (c) 2025, Manage car loans and contributors
# # For license information, please see license.txt

# # import frappe


# def execute(filters=None):
# 	columns, data = [], []
# 	return columns, data


import frappe
import json
 
@frappe.whitelist(allow_guest=True)
def execute(filters=None):
    # Ensure filters is dict
    if isinstance(filters, str):
        filters = json.loads(filters)
 
    if not filters:
        return [], []
 
    columns = [
        {"label": "Tracker ID", "fieldname": "name", "fieldtype": "Link", "options": "Tracker"},
        {"label": "Status", "fieldname": "contact_type", "fieldtype": "Data"},
        {"label": "Remarks", "fieldname": "remarks", "fieldtype": "Data"},
        {"label": "Contact No", "fieldname": "contact_no", "fieldtype": "Data"},
        {"label": "Permanent Address", "fieldname": "permanent_address", "fieldtype": "Data"},
        {"label": "URL", "fieldname": "url", "fieldtype": "Data"},
        {"label": "Regn_no", "fieldname": "regn_no", "fieldtype": "Data"},
        {"label": "CM Name", "fieldname": "cm_name", "fieldtype": "Data"},
        {"label": "Pan No", "fieldname": "fast_tag", "fieldtype": "Data"},
        {"label": "Tenure", "fieldname": "tenure", "fieldtype": "Data"},
        {"label": "Make", "fieldname": "make", "fieldtype": "Data"},
        {"label": "Loan No", "fieldname": "loan_no", "fieldtype": "Data"},
        {"label": "Date", "fieldname": "date", "fieldtype": "Date"},
    ]
 
    values = {}
    customer_conditions = []
 
    # Case 1: direct URN filter
    if filters.get("uno"):
        customer_conditions.append("c.urn_our_indication = %(uno)s")
        values["uno"] = filters.get("uno")
 
    # Case 2: other identifiers
    if filters.get("regn_no"):
        customer_conditions.append("c.regn_no = %(regn_no)s")
        values["regn_no"] = filters.get("regn_no")
 
    if filters.get("loan_no"):
        customer_conditions.append("c.loan_no = %(loan_no)s")
        values["loan_no"] = filters.get("loan_no")
 
    if filters.get("policy_no"):
        customer_conditions.append("c.policy_no = %(policy_no)s")
        values["policy_no"] = filters.get("policy_no")
 
    if filters.get("date"):
        customer_conditions.append("DATE(c.dt) = %(date)s")
        values["date"] = filters["date"].split("T")[0]
  
    if not customer_conditions:
        return columns, []
 
    # First resolve matching customers
    customer_query = f"""
        SELECT name
        FROM `tabCustomer Information` c
        WHERE {" AND ".join(customer_conditions)}
    """
    customers = frappe.db.sql(customer_query, values, as_dict=True)
 
    if not customers:
        return columns, []
 
    customer_names = [c["name"] for c in customers]
 
    # Now fetch all trackers for those customers
    data = frappe.db.sql(
        """
        SELECT
            t.name,
            t.contact_type,
            t.remarks,
            t.contact_no,
            t.permanent_address,
            t.url,
            t.regn_no,
            t.cm_name,
            t.fast_tag,
            t.tenure,
            t.make,
            t.loan_no,
            t.date,
            t.amount
        FROM `tabTracker` t
        WHERE t.uno IN %(customer_names)s
        """,
        {"customer_names": tuple(customer_names)},
        as_dict=True,
    )
 
    return columns, data