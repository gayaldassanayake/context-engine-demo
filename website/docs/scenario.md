---
title: "The scenario: HHM Consulting"
---

import {Graph} from '@site/src/components/Diagram';

# The scenario: HHM Consulting

HHM Consulting is a fictional management consulting firm. Its consultants help small and mid-sized businesses, such as Brightline Couriers, Mosswood Hotels and Pellow Outdoor Gear, with strategy, operations, and people and organisation, mostly over online calls. Helena Voss is the managing partner and Anita Shah looks after HR. All names are fictional.

The engine on the [demo site](https://demo-context-engine.wdt.choreoapps.dev/) has read the firm's records from five systems.

## The five sources

| Source | What it holds |
| --- | --- |
| **Salesforce** | Clients (accounts), their contacts, and engagements (opportunities) won, lost and in the pipeline |
| **SAP SuccessFactors** | The staff directory: employees, their roles, start dates and contact details |
| **PostgreSQL** | Client payments, and the consultants with the clients each one works with |
| **Google Drive** | Proposals, statements of work, kick-off and other meeting notes, reports, and the firm's policies |
| **Google Calendar** | The consultants' meetings: client calls and workshops |

## How the records link

No source holds a whole story. A client is an account in Salesforce, a name in a statement of work, an entry in a consultant's client list in PostgreSQL, and a company named on a calendar event.

<Graph
  label="How the records link across the five sources"
  width={740}
  height={400}
  nodes={[
    {id: 'meeting', title: 'Meeting', sub: 'Google Calendar', x: 90, y: 255},
    {id: 'doc', title: 'SOW, notes, report', sub: 'Google Drive', x: 360, y: 255},
    {id: 'contact', title: 'Contact', sub: 'Salesforce', x: 360, y: 145},
    {id: 'employee', title: 'Employee', sub: 'SAP SuccessFactors', x: 360, y: 365},
    {id: 'account', title: 'Client account', sub: 'Salesforce', x: 650, y: 255},
    {id: 'opp', title: 'Engagement', sub: 'Salesforce', x: 650, y: 145},
    {id: 'consultant', title: 'Consultant', sub: 'PostgreSQL', x: 650, y: 365},
    {id: 'payment', title: 'Payment', sub: 'PostgreSQL', x: 650, y: 35},
  ]}
  edges={[
    {from: 'meeting', to: 'contact', label: 'attendee', out: ['right', -8], in: ['bottom', -45]},
    {from: 'meeting', to: 'employee', label: 'attendee', out: ['right', 8], in: ['top', -45]},
    {from: 'doc', to: 'contact', label: 'names'},
    {from: 'doc', to: 'employee', label: 'names'},
    {from: 'doc', to: 'account', label: 'names client'},
    {from: 'contact', to: 'account', label: 'works at', out: ['right', 8], in: ['top', -40]},
    {from: 'consultant', to: 'employee', label: 'same person'},
    {from: 'consultant', to: 'account', label: 'client list'},
    {from: 'opp', to: 'account', label: 'for'},
    {from: 'payment', to: 'opp', label: 'pays for'},
  ]}
/>

A person links across systems by email: the same address appears in SAP, in the consultants table, on Salesforce contacts and on calendar invitations.

## Questions to try

Try these on the demo site's **Ask** page. Each answer is spread over several sources.

| Question | Where the parts of the answer are |
| --- | --- |
| What is Rosa Delgado's role, and which consultant works with her? | **Salesforce:** Rosa Delgado is the HR Director at Pellow Outdoor Gear.<br/>**Google Calendar:** three meetings with both Rosa and Mateo Silva.<br/>**Google Drive:** the Pellow statement of work names Rosa as client contact and Mateo as consultant.<br/>**SAP SuccessFactors:** Mateo's employee record. |
| Who are our contacts at Mosswood Hotels, and who attended their kick-off meeting? | **Salesforce:** two contacts, Lena Brooks (COO) and Tom Reyes (HR Manager).<br/>**Google Calendar:** the kick-off on November 25 with Daniel Okafor and Lena Brooks.<br/>**Google Drive:** the kick-off notes list the attendees and say Tom Reyes joins later for the rota rules. |
| Who at HHM handles the Ardent Logistics account? | **Salesforce:** the opportunity's description says "Consultant: Daniel Okafor".<br/>**Google Calendar:** the intro call with Grace Liu lists Daniel Okafor.<br/>**PostgreSQL:** nothing. Ardent Logistics isn't in any consultant's client list, so the answer has to come from the other two. |

## The dataset

The HHM Consulting data comes from [Nuvindu/sample-ai-agents](https://github.com/Nuvindu/sample-ai-agents) on GitHub, which also describes every record and field.
