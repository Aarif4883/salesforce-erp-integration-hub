# Design Decisions

## Outbound (Salesforce to ERP)
- Order create/update par CDC event aayega
- Subscriber Queueable Apex se ERP ko callout karega

## Inbound (ERP to Salesforce)
- ERP, Apex REST endpoint ko call karega
- Record `ERP_Id__c` (External ID) par upsert hoga, duplicate nahi banega

## Error Handling
- Callout fail hone par `Integration_Log__c` mein entry banegi
- Maximum 3 retry, phir status Failed

## Source of Truth
- Salesforce hi Order ka master hai