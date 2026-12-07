Perform a complete requirements discovery and synchronization
analysis for this project.

Sources:
- Local documentation in docs/
- Existing GitHub repository
- GitHub Issues
- Pull Requests
- PR reviews and comments
- Issue discussions
- Relevant commits and repository documentation

Tasks:
1. Analyze the local functional and technical requirements.
2. Examine the available GitHub project history.
3. Compare both sources.
4. Identify new, modified, contradictory and obsolete requirements.
5. Classify each finding by validation status.
6. Identify affected modules and technical components.
7. Produce a requirements change report with source URLs.
8. Propose updates to docs/ without modifying files.

Do not implement any code.
Do not modify official documentation.
Do not consider unapproved proposals as confirmed requirements.
 ---------------------------------------

Use the Requirements Analyst and Architect agents.
Execute local model requests sequentially.


Use Playwright MCP to inspect the running application:

URL: http://localhost:3001

The application may require authentication.

If a login page appears:
- Stop and allow me to log in manually.
- Do not request my credentials.
- Continue only after I confirm successful login.

Then:
1. Explore all accessible pages and menus.
2. Identify protected pages and user workflows.
3. Inspect forms, tables and dashboards.
4. Record the observed functionality.
5. Identify errors and incomplete workflows.

READ-ONLY MODE:
Do not create, update or delete records.
Do not submit business transactions.
Do not modify application settings.

Produce a structured application audit report.
Do not modify project files.