# Case study: Redesigning event enquiry and menu-response workflows

**Agnieszka Galicka-Mlynarczyk · Hospitality Operations · Workflow Automation**  
**Status:** Iterative workflow development. Public materials are a credential-free reconstruction using fictional data.

## 1. The business challenge

Private events generate repeated administration: enquiries need classifying, dates and headcounts need checking, menu responses need consolidating, and missing details require follow-up. The work is spread across incoming email, event coordination and spreadsheets.

The operational opportunity was to reduce repetitive handling and improve consistency while retaining staff oversight of guest communications and information that may be sensitive.

## 2. My role

I identified and worked on the operational use cases using AI-assisted technical guidance. My contribution centred on understanding the actual hospitality workflow, determining which information mattered, shaping review rules and iteratively configuring and troubleshooting the automations.

The private exports provide evidence of workflow design and code/configuration iterations. They do not alone establish independent engineering ownership or measured business impact.

## 3. The workflow approach

Three related patterns were explored:

1. **Enquiry triage:** Detect private dining requests, extract basic details, and prepare drafts that staff review before sending.
2. **Response tracking:** Read structured email-form responses, compare them against an Excel tracker and avoid duplicate records.
3. **Menu-choice management:** Extract required menu fields, validate completeness, preserve dietary notes and record new responses.

The technical patterns involve n8n triggers, conditional routing, JavaScript, HTML extraction and Microsoft integration nodes. The public demonstration uses intentionally simplified, detached versions of these patterns.

## 4. What changed through iteration

Early triage versions focus on routing and drafting. A later version adds an n8n processing-log table and an existence check, showing attention to repeated message processing. The private menu-response workflow also includes stricter required-field validation, message-ID-based duplicate tracking and precautions against formula-like spreadsheet input.

These are visible design changes in the exported definitions—not proof that every production edge case has been resolved.

## 5. Responsible automation decisions

- **Human oversight:** Drafts are prepared for staff review, not silently sent in the public demo.
- **Deterministic logic:** Explicit conditions are sufficient for many tasks. No generative AI model is required for classification and basic field validation in this example.
- **Failure visibility:** Unknown date formats or absent information are flagged rather than guessed.
- **Privacy:** Guest names and dietary requirements must not be published in demonstrations. Public records are entirely invented.
- **Repeat processing:** Synthetic message IDs illustrate duplicate detection rather than blindly appending every response.
- **Data safety:** Example values beginning with formula-like characters are escaped before proposed spreadsheet output.

## 6. Demonstrable evidence

**Available from original private exports:** integration types, workflow structures, routing conditions, example JavaScript logic, multiple revisions and activation flags. One export is marked active; others are not.

**Available from this public reconstruction:** offline interactive demonstration, importable n8n example with a manual trigger, nine automated tests and synthetic screenshots.

**Not yet verified:** sustained live usage, delivery success, user adoption, accuracy over real-world email variants, tracked time savings, financial value and measured reductions in error rates.

## 7. Testing and limitations

The public example has nine automated tests for its own logic. The original private workflow configurations were inspected but not executed in a live connected environment as part of this showcase.

Important differences: the public example does not authenticate to email or Excel, parse all real-world HTML variants, persist records in a database, send messages or process actual dietary information. It simulates these decisions locally and should never be presented as a production deployment.

## 8. Next sensible steps

- Build a safe end-to-end integration test against a fictional test mailbox and workbook, with explicit authorisation.
- Define a small exception dataset (missing date, malformed response, duplicate, unexpected format, dietary note) and acceptance criteria.
- Measure administrative handling time using a before/after process with repeatable samples.
- Test permissions, error handling, observability and handover instructions.
- Document what an operations team member would need to review before approving a response.

## Transferable capabilities

Business process discovery · Automation opportunity assessment · Workflow orchestration · Data validation · Systems integration · Human-in-the-loop design · Operational privacy · Iterative testing · Technical collaboration
