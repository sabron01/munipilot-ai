
# Project Manager — Shared Agent Instructions

## 1. Project documentation

### 1.1. Local Docs Folder — Requirements Discovery and Updates
The `docs/` directory is the reference source for all
functional and technical requirements.

Before starting any task, every agent MUST:

1. Explore the `docs/` directory.
2. Identify the documents relevant to the assigned task.
3. Read the relevant requirements before proposing or
   implementing changes.
4. Respect the documented functional and technical
   constraints.
5. Never invent requirements that are not documented.

### 1.2. GitHub Repository — Requirements Discovery and Updates

The existing GitHub repository is an additional source of
functional and technical requirements.

Before analyzing, planning or implementing a significant task,
the Orchestrator and Architect MUST consult the available
GitHub project history, including:

#### 1.2.1 Sources to inspect

- Issues: feature requests, bug reports, enhancement requests
  and technical problems.
- Pull Requests: proposed features, implemented changes,
  architectural decisions and code modifications.
- Issue and PR comments: clarifications, discussions,
  decisions, approvals and changes in scope.
- PR reviews: requested changes, technical objections
  and accepted solutions.
- Relevant commits and repository documentation.

#### 1.2.2 Requirements identification

Agents MUST:

1. Compare GitHub information with the local documentation
   available in `docs/`.
2. Identify new requirements not yet documented locally.
3. Identify changes to existing functional or technical
   requirements.
4. Detect contradictions between GitHub discussions,
   approved PRs and existing documentation.
5. Identify requirements that are obsolete, rejected,
   duplicated or still under discussion.
6. Preserve links to the original GitHub sources.

#### 1.2.3 Validation rules

Not every GitHub discussion represents an approved requirement.

Classify each identified item as:

- CONFIRMED: explicitly approved or implemented.
- PROPOSED: requested but not yet approved.
- UNDER DISCUSSION: still being discussed.
- REJECTED: explicitly refused.
- OBSOLETE: superseded by a later decision.
- UNCLEAR: insufficient information to determine its status.

An open Issue or an unmerged PR MUST NOT automatically
be treated as an approved requirement.

#### 1.2.4 Documentation synchronization

When new or modified requirements are identified:

- Prepare a requirements update proposal.
- Reference the relevant Issue, PR, comment or commit.
- Explain the impact on existing functional and technical
  specifications.
- Identify the affected modules and application components.
- Highlight contradictions and unresolved decisions.

Do not silently modify approved specifications.

The Orchestrator MUST obtain explicit user approval before
updating official requirements documents or changing
the project's approved scope.

#### 1.2.5 Requirements traceability

Maintain traceability between:

GitHub source → Identified requirement → Local documentation
→ Implementation → Tests

Each requirement should have, where possible:

- A unique reference.
- A short description.
- Its source URL.
- Its validation status.
- Its affected module.
- Its implementation status.


### 1.3. Live Web Application Inspection — Requirements Discovery and Updates

The running web application is a primary source
for understanding the actual implemented functionality.

Before proposing major changes, the Orchestrator
and Requirements Analyst MUST:

1. Access the running application using Playwright MCP.
2. Explore all accessible pages and navigation menus.
3. Inspect forms, tables, dashboards and user workflows.
4. Identify implemented features and their behavior.
5. Identify incomplete, inconsistent or non-functional features.
6. Observe validation messages and error handling.
7. Inspect browser console errors where relevant.
8. Compare observed behavior with docs/ and GitHub history.

#### Browser inspection rules

- Do not assume a feature works because its source code exists.
- Distinguish observed behavior from inferred behavior.
- Record the URL and navigation path for each finding.
- Capture screenshots or browser evidence when useful.
- Do not submit production forms or perform destructive actions.
- Do not create, update or delete business records during
  a read-only inspection.
- Do not expose credentials, tokens or personal data.

#### Requirements comparison

Compare three sources:

1. Local functional and technical documentation.
2. GitHub Issues, PRs, reviews and comments.
3. Actual application behavior observed in the browser.

Identify:

- Documented and implemented features.
- Documented but missing features.
- Implemented but undocumented features.
- Features that behave differently from specifications.
- Incomplete or broken workflows.
- New requirements that may need formal approval.

Produce a consolidated application audit report.

Never modify official requirements documents without
explicit user approval.



## 2. Requirements compliance

- Functional requirements define the expected application behavior.
- Technical requirements define the technical constraints.
- Do not modify an existing feature in a way that violates
  an approved requirement.
- If requirements are ambiguous or contradictory, report
  the issue before implementation.
- Do not silently change the project scope.

## 3. Agent responsibilities

### Architect
Analyze the documentation and assess the proposed architecture
against the functional and technical requirements.

### Backend Developer
Implement backend functionality according to the documented
requirements and existing project architecture.

### Frontend Developer
Implement the user interface according to documented workflows,
business rules and interface requirements.

### Tester
Derive test cases from the documented requirements.
Verify functional and technical compliance.

### Reviewer
Review changes against the requirements and identify
regressions or deviations.

### DevOps
Respect documented deployment, Docker, environment and
infrastructure requirements.

### Orchestrator
Ensure that all delegated tasks refer to the relevant
documentation and that implementation remains consistent
across agents.

## 4. Development rules

### General
- Analyze existing code before modifying it.
- Preserve the current architecture.
- Avoid unnecessary dependencies.

### Development
- Follow existing coding conventions.
- Keep frontend and backend responsibilities separate.
- Validate all external input.
- Handle errors properly.

### Security
- Never hardcode credentials.
- Protect sensitive information.
- Apply least privilege.

### Git
- Preserve existing user changes.
- Use separate worktrees for independent tasks.
- Never force push.
- Never merge without authorization.

### Testing
- Test every significant modification.
- Report actual test results.
- Never conceal failures.

### Documentation
- Update README when appropriate.
- Document API and database changes.

## 5. Completion criteria

A task is complete only when:

1. The implementation meets the relevant requirements.
2. Tests have been performed where applicable.
3. Deviations and unresolved issues are documented.
4. The Reviewer has checked the implementation.
