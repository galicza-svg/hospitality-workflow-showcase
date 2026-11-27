# Publication safety and privacy checklist

This repository is a **clean-room-style educational reconstruction**. Its fictional examples are deliberately detached from a real workplace.

## What is deliberately excluded

- Real guest names, identities, emails, dietary requirements, menus, attendance lists or correspondence.
- Event or client names associated with private bookings.
- Email/IMAP/Outlook/OAuth credentials and account references.
- Microsoft Excel workbook IDs, worksheet IDs, table IDs and OneDrive/SharePoint links.
- n8n instance/project IDs, webhook IDs, credential IDs, email folder identifiers and execution history.
- Internal business processes that would reveal private commercial terms or sensitive customer relationships.

## Controls in this demonstration

- No APIs, accounts, forms that submit externally, cookies or analytics.
- No outgoing email or real spreadsheet writes.
- All message data are invented and kept in memory during the browser session only.
- Rendering uses text nodes rather than trusting unescaped HTML from simulated messages.
- Formula-like spreadsheet values are prefixed before presenting them as potential export cells.
- Incomplete or ambiguous values are routed to manual follow-up.

## Before making any future version public

1. Do **not** upload real n8n exports without a line-by-line metadata and secret review, including history and pinned data.
2. Check whether employer-created code, workflow structures or screenshots may be publicly disclosed under applicable IP and confidentiality policies.
3. Use fictional or independently created business information; remove client branding unless permission is explicit.
4. Never include production tokens, OAuth IDs, webhook endpoints or workbook/resource identifiers, even if they do not appear to be secrets.
5. Check any screenshot for browser tabs, URLs, profile initials, email addresses and real data in the n8n execution inspector.
6. Do not claim production adoption, savings or measured accuracy without supporting evidence.
7. Any real deployment would require access controls, retention rules, data minimisation, incident handling and appropriate treatment of dietary/allergy data.

**The current demonstration package was checked for the original project's distinct identifiers and client terms, but any user changes should be reviewed again before publication.**
