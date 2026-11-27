# Hospitality Event Workflow Showcase

**Business process design · n8n-inspired workflow orchestration · validation · human oversight**

[![Synthetic data](https://img.shields.io/badge/Data-100%25%20fictional-0f9e91)](#privacy-and-publication) [![Email sending](https://img.shields.io/badge/Email%20sending-Disabled-64748b)](#try-the-interactive-demo) [![Project type](https://img.shields.io/badge/Type-Demonstration-4f63c9)](#project-status-and-attribution)

*A publication-safe reconstruction of patterns from private hospitality-operations automation work by Agnieszka Galicka-Mlynarczyk.*

> **Important:** This is a standalone **demonstration**, not a connection to an actual restaurant, a real event, client mailboxes, or guest information. No actual client data or system configuration is included. The private source workflows are deliberately **not** published here.

![Workflow architecture illustration using fictional data](assets/workflow-architecture.svg)

## Why this project exists

Private-event operations often require someone to read incoming enquiries, identify what information is missing, draft a response, collect guests' menu choices, and reconcile those choices into a tracker. Much of that coordination can be repetitive, but guests, staff and sensitive dietary details require care.

This showcase illustrates a decision: **use straightforward rules and integrations where they solve the problem, rather than adding generative AI unnecessarily.**

## What the demo shows

| Capability | Demonstration behaviour | Human control |
| --- | --- | --- |
| Email classification | Routes fictional event-related messages and distinguishes administrative messages | Unclassified items are not acted on automatically |
| Required-field checks | Validates event date and positive guest count | Missing details are flagged |
| Draft preparation | Creates text for staff review | **No automatic email sending** |
| Menu-response validation | Requires name, starter, main and dessert | Incomplete choices need follow-up |
| Duplicate prevention | Tracks synthetic message IDs in memory for the session | Duplicate submissions do not create a second recorded result |
| Data-handling precaution | Prefixes formula-like spreadsheet text before any proposed export | No live workbooks are accessed |

### Try the interactive demo

Open [`index.html`](index.html) in your browser after downloading this repository. No build process, API keys, services or installations required. It works offline.

Try these four scenarios:

1. Run **Complete enquiry** → watch a staff-review draft appear.
2. Run it a second time → watch the duplicate detector prevent repeat processing.
3. Switch to **Menu response tracker** and select **Missing main course** → see the exception.
4. Select **Spreadsheet formula protection** → see a potentially unsafe cell value escaped in the synthetic output.

Results are displayed and remembered **in the current browser tab only**. Reloading or resetting clears everything. No personal data is collected, stored remotely or transmitted.

## Original development context and evidence

The private source work comprised multiple workflow versions using n8n, Microsoft Outlook / IMAP and Excel, including event enquiry triage and guest-response tracking. The original exported configurations show:

- Email classification and drafted responses for staff review.
- HTML / field extraction and Excel integration.
- An evolution from basic email classification to duplicate checks and processing logs.
- Guest-response validation, unique-message tracking and safeguards against spreadsheet-formula-like text.

**Evidence boundary:** One private tracker export was marked **active**, while other versions were marked inactive. This export metadata is not evidence of sustained production performance, attendance outcomes, saved hours or successful rollout. None of those figures is claimed here.

## Architecture of this public demonstration

```mermaid
flowchart LR
    A[Invented message] --> B{Message type}
    B -->|Event enquiry| C[Validate event details]
    B -->|Menu response| D[Validate menu fields]
    B -->|Other| E[No automatic action]
    C --> F{Message ID seen?}
    D --> F
    F -->|Yes| G[Ignore duplicate]
    F -->|No| H{Complete?}
    H -->|No| I[Request staff follow-up]
    H -->|Yes| J[Draft / synthetic record]
    J --> K[Human review]
```

The importable [`workflows/synthetic-n8n-demo.json`](workflows/synthetic-n8n-demo.json) is a **separate, credential-free educational workflow**, not an export of an operational environment. It uses a manual trigger and Code nodes to demonstrate the branching logic with invented examples. It never connects to Outlook, IMAP, Microsoft Excel, SharePoint or any private system.

## Run tests

This repository requires **Node.js 18 or later** only for testing:

```bash
node --test tests/workflow.test.cjs
```

These tests verify the **public example logic**: routing, valid and invalid dates, required fields, duplicate handling, dietary-note preservation, formula-like input and missing identifiers. Passing tests do **not** validate the private workflows or any real integration.

## Project status and attribution

- **Professional role:** Initiated the operational use cases and developed/iterated workflows using AI-assisted technical guidance; evaluated operational suitability and privacy considerations.
- **Technical approach:** n8n-inspired orchestration, deterministic validation, JavaScript, email/Excel integration patterns, staff review.
- **Public deliverable:** Reconstructed demonstration with fictitious records, independent tests and architecture documentation.
- **Not claimed:** An autonomous AI agent, production-ready hospitality software, a live guest-facing system, or quantified financial savings.

The public example is original demonstration code, not the private employer source repository. It is intentionally simplified to make the design decisions inspectable.

## Privacy and publication

Do not upload original workflow exports or screenshots that reveal guests, food allergies, event clients, staff identifiers, credentials, workbook IDs, mailbox/folder references or internal project paths. See [`SECURITY_AND_PRIVACY.md`](SECURITY_AND_PRIVACY.md) before creating a public repository.

The demo uses names, dates and event information invented for this showcase. Dietary requirements in real operations may warrant heightened privacy safeguards. No real records are required to understand or run this example.

**Employment/IP note:** Permission to publish employer-created workflow code or internal operating details may be restricted. This reconstructed public demonstration should be reviewed against applicable employer confidentiality and intellectual-property obligations before publication.

## Explore the case study

Read [`CASE_STUDY.md`](CASE_STUDY.md) for the business problem, design decisions, constraints, testing and lessons learned. Use [`DEMO_STORYBOARD.md`](DEMO_STORYBOARD.md) to capture a short evidence-led walkthrough.

**Contact:** [agnieszka.galicka.ai@gmail.com](mailto:agnieszka.galicka.ai@gmail.com) · [LinkedIn](https://www.linkedin.com/in/agnieszka-galicka/)
