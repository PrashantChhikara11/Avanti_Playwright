Read and follow all instructions in `prompts/utilities_prompt.md`.

Create or update the required helper and utility files under each project's `utils/` folder:

- **Avanti Finance (web):** follow **Part A – Shared** and **Part B – Avanti Finance**.
- **FakeStore API:** follow **Part A – Shared** and **Part C – FakeStore API**.

Target structure:

```
.env                      # one shared file for both projects (AVANTI_*, FAKESTORE_*)
.env.example
prompts/
└── utilities_prompt.md

avanti/
└── utils/
    ├── DataReader.ts     # Part A – shared
    ├── dataGenerator.ts  # Part B
    ├── envConfig.ts      # Part B
    └── helper.ts         # Part B

fakestore/
└── utils/
    ├── DataReader.ts     # Part A – shared
    ├── dataGenerator.ts  # Part C
    └── helper.ts         # Part C
```

Requirements:
- Follow every requirement defined in `utilities_prompt.md`.
- Create each file only in the project folder its part names: no `envConfig.ts` in FakeStore. Do not create `dbClient.ts` or any database utility in either project.
- Read environment values from the shared root `.env` using the prefixed names (`AVANTI_*`, `FAKESTORE_*`).
- Reuse existing utilities when appropriate instead of creating duplicate functionality.
- Keep the implementation compatible with Playwright + TypeScript.
- Use the existing project structure, aliases, naming conventions, and dependencies.
- Do not modify unrelated files.
- Do not create unnecessary utilities.
- If a required utility already exists, update it only when necessary.
- After implementation, list the utility files created or updated per project (Avanti / FakeStore) and briefly explain their purpose.
