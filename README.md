# MongoDB NoSQL Analysis — Global Tech Companies Dataset

Academic project — Bases de Datos NoSQL, MSc Big Data, Data Science & AI (UCM NTIC)

## Overview

Data analysis project on a real-world dataset of 18,801 tech companies using MongoDB,
covering data import, transformation, CRUD operations, and aggregation pipelines.

## What this covers

- **Data import & exploration**: Loaded via MongoDB Compass into NoSQLBooster;
  inspected document structure, field types, and data quality issues across 18,801 documents.
- **Data transformation**:
  - Null handling: replaced missing `number_of_employees` values across 9,912 documents.
  - Type conversion: transformed `tag_list` from comma-separated strings to arrays
    (14,748 documents) for efficient array operator queries.
  - Date normalization: converted `updated_at` field from string to ISODate format
    across all 18,801 documents.
- **CRUD operations**: `insertOne` and `insertMany` with document validation.
- **Queries (11)**: filtering by category, employee count, founding year, update date,
  office location (`$size`, nested array queries), tags, and funding rounds (`$exists`).
- **Aggregation pipelines (5)**:
  - Company count by category.
  - Average employees per category (excluding nulls).
  - Combined volume vs. size analysis by sector.
  - Multi-country presence detection (`$unwind`, `$addToSet`, `$size`).
  - Top companies by competitor count (`$ifNull`, `$project`, `$sort`).

## Key findings

- Web is the largest category (3,788 companies); dataset last updated in 2013.
- Automotive sector has the highest average employees (~57,000) but only 3 companies —
  illustrating how averages are skewed by low sample sizes.
- Google has offices in 30 countries; Yelp leads competitor count with 47.

## Tech stack

- MongoDB, NoSQLBooster, MongoDB Compass
- JavaScript (MongoDB query language)

## Repository contents

- `codigo_eloy.js` — full query and transformation script
- `NOSQL Práctica_Eloy.pdf` — full report with outputs and analysis *(Spanish, PDF)*

## Dataset

Crunchbase companies dataset (18,801 documents), not included in this repo due to its size.
A public copy is available as `companies.json` in
[mongodb-json-files](https://github.com/ozlerhakan/mongodb-json-files/tree/master/datasets).

## Academic context

Project developed as part of the NoSQL Databases module, MSc Big Data, Data Science
and AI — Universidad Complutense de Madrid (UCM NTIC), 2026–2027.
