---
slug: /
title: The context problem
---

import {RagBaseline, ChunkCannotTell, ToolsNoRelationships, ContextChain, TwoRuns} from '@site/src/components/ProblemFigures';

# The context problem

An AI agent can find the right document, call the right tools, and still give the wrong answer. The model isn't the weak link. What it was given is: a paragraph without the facts that decide whether it applies, or records without the links between them.

Agent failures are increasingly context failures, not model failures. This page shows where that context goes missing, using two everyday questions: a contractor asking about an equipment allowance, and a sales team asking about a renewal discount.

## Agents need enterprise data

To be useful at work, an agent has to answer from the organisation's own data: the CRM, the HR system, the ERP, application databases, document stores and operational services. Each holds records and documents in its own shape, with its own identifiers, and changes at its own pace.

## RAG answers bounded questions

The usual first step is **RAG** (retrieval-augmented generation): answering from your own content. Ahead of time, documents are cut into short passages called **chunks**. Each chunk is turned into an **embedding**, a list of numbers that captures its meaning, and stored in a vector index where passages with similar meaning sit close together. When a question arrives, it is embedded the same way, the closest chunks are retrieved, and the model answers from the question plus those chunks.

<RagBaseline />

Ask about the laptop allowance for a new joinee, and the right paragraph comes back with the answer in it.

## A chunk can't say whether it applies

Now a contractor asks whether they can claim home-office equipment. Retrieval finds the equipment policy, and the passage is exactly on topic. But whether it covers this person depends on facts held somewhere else: who they are, and on what terms they work here.

<ChunkCannotTell />

## Tools reach the data, not the relationships

Agents go further than RAG. They work autonomously and use **tools**: functions they can call to look something up or act, such as fetching a person's record or searching documents. Each **tool call** returns a result, and the model decides what to do next.

Give the agent the contractor's question and it calls two tools. Both succeed. It now has the person and a policy, but not the record that links them: the engagement that says this person is an agency-supplied contractor.

<ToolsNoRelationships />

## Context is a chain across systems

The answer sits at the end of a chain. The person's record leads to their engagement, the engagement records the contract type, and the contract type points to the policy that governs it. Three of those links are in the HR system; the last is a document on Google Drive.

<ContextChain example="contractor" />

Business questions work the same way. To decide whether Acme can get a 15% renewal discount, an agent has to go from the account to the renewal opportunity, to the agreement that governs it, to the amendment that changed the discount terms, to the discount policy, and finally to the approval record in the CRM. The question names only Acme.

<ContextChain example="acme" />

## Assembling it at run time is unreliable

An agent left to find that chain by itself, one tool call at a time, won't always find all of it. Ask the Acme question twice, with the same tools and the same permissions, and you can get two different answers.

<TwoRuns />

In Run A, the agent recognises that the Acme account in the CRM and the company named in the agreement are the same, follows the agreement to its amendment, and checks the approval. In Run B, it searches by name, misses the amendment, and offers a discount that isn't approved yet. And even when a run gets it right, nothing keeps that work: the next question, or the next agent, starts again from scratch.

## The cost

Models reason well over what they are given. What they are given may be missing, wrong, or ungoverned.

Detailed prompts, fine-grained tools and skills (packaged instructions for a task) help, but they cost autonomy and assume the questions are known up front, which is rarely true in natural language. Left to work it out at run time, agents can break down at scale:

- **Missed.** Not every tool gets called, and not every relationship is found.
- **Inconsistent.** Context differs across turns and across agents.
- **Repeated.** The same discovery work, again and again.
- **Unrecorded.** Little record of what an agent relied on when it acted.
- **Rebuilt.** Each team rewires data access and access control.

**Agent failures are increasingly context failures, not model failures.**

What agents need instead is a governed, maintained context layer over the organisation's systems, and that is what [the Context Engine](./context-engine.md) provides.
