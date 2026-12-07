# Salesforce ERP Integration Hub

Real-time, two-way integration between Salesforce and an external ERP system, built with Change Data Capture, Queueable Apex, Apex REST, Platform Events, and automatic retry with error logging.

## Architecture

```mermaid
flowchart LR
    A[Salesforce Order__c] -->|CDC event| B[Apex Subscriber]
    B -->|Queueable callout| C[External ERP API]
    C -->|Apex REST inbound| A
    B -.->|Failure| D[Integration_Log__c]
    D -.->|Retry max 3| B
```

## Tech Stack

- Salesforce (Apex, LWC, Platform Events, CDC)
- Node.js + Express (mock ERP API)
- Salesforce CLI (sf), GitHub Actions (CI/CD)

## Features (planned)

- Outbound sync: Salesforce to ERP using CDC and Queueable Apex
- Inbound sync: ERP to Salesforce using Apex REST with idempotent upsert
- Error logging and automatic retry (max 3 attempts)
- LWC dashboard to view logs and retry failed syncs
- CI/CD pipeline with GitHub Actions

## Live Mock ERP

https://hub-mock-erp.onrender.com/health

## Setup Steps

Coming soon.

## Project Structure

```
force-app/    Salesforce source code
mock-erp/     Node.js dummy ERP API
docs/         Diagrams and design notes
```