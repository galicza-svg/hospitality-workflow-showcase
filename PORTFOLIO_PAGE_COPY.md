# Website-ready project card and case-study copy

## Project card

**Hospitality Event Workflow Automation**  
*n8n · Email and spreadsheet integrations · Data validation · Responsible automation*  
**Status:** Internal workflow development + published synthetic demonstration

Designed and iterated hospitality event workflows to triage enquiries, extract structured guest responses, detect duplicates and prepare operational handovers. A reconstructed public demo illustrates the decision logic using fictional data, without exposing customer or business records.

**Links to add after publication:** [Case study] · [View safe GitHub repository] · [Try fictional workflow demo]

---

## Project detail

### Hospitality event operations: designing reliable workflows around people and data

Event teams coordinate large volumes of information between email, guest communications and spreadsheets. A common source of friction is repetitive manual checking: which enquiries contain all required information, which replies need follow-up, and which menu responses have already been recorded?

I explored n8n workflows to make those handovers more structured. The work included event-enquiry triage, preparing email drafts for staff review, extracting form responses, recording information in Excel and introducing validation to reduce duplicate or incomplete entries.

The development evolved through several workflow versions. Later configurations added explicit message-ID handling, duplicate checks and validation of mandatory menu fields. I also explored how to preserve dietary notes accurately while preventing formula-like spreadsheet inputs from being interpreted as executable cells.

**A key design decision was not to add generative AI where deterministic rules were sufficient.** Sensitive information and guest communications still require controlled access, appropriate human review and clear handling of exceptions.

For portfolio purposes, I rebuilt a simplified interactive demonstration using invented enquiries, guests and menu selections. It demonstrates routing, missing-field handling, duplicate detection and staff-review decisions without accessing any live business systems.

**My contribution:** Identifying operational needs, translating them into workflow requirements, AI-assisted n8n configuration, iteration and troubleshooting.

**Current evidence:** Configured n8n workflows and a standalone fictional demonstration with nine automated tests. One original tracker export is marked active, but independently measured adoption, reliability and cost/time outcomes are not yet available.

**Skills demonstrated:** Workflow mapping · n8n orchestration · Integration design · Validation · Iterative testing · Human oversight · Privacy-aware demonstration.

*All public demo data are synthetic. The original internal workflows and customer information are not published.*
