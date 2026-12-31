# Topical Changes Specification

"Topical Changes" is a specification for describing changes for both agents and humans.

## Version

`UNRELEASED`

## Format

```text
<subject>: <title>

<description>
```

## Specification

The requirements must be met for a given change to meet the specification. The recommendations are
encouraged to get the most out of it.

### Requirements

- A description must begin with a header consisting of a non-empty subject, terminating with a colon
  followed by a space and a non-empty title
- The subject must contain no whitespace or colons
- The subject must be singular, even if multiple domains were affected (pick the most affected or
  the primariy one)
  - This plays nicely with stack-based development, which will be touched on in
    [Recommendations](#recommendations)
- The subject must name a domain or topic
  - Action labels such as `fix`, `feat`, and `chore` are invalid
- The title must begin with a present-tense imperative verb, such as `add`, `delete`, `ensure`,
  `enforce`, or `modify`
- The entire header must be 50 characters or fewer, including the subject, colon, and separating
  space
- Barring the header, each line of the description must be 72 characters or fewer
- There must be a non-empty description underneath the header
- There must be a blank, empty newline between the header and the description
- The subject(s) are dynamically created and not tracked in a fix location
  - This allows for flexibility over time and avoids keeping a subject backlog
- Co-authoring must be avoided for both humans and agents

### Recommendations

- Changes should be independently landable, but can be dependent on descendants in a stack
- Changes should be stack-based
- The subject should identify the domain affected by the change, using terminology appropriate to
  that domain
- The description should explain the motivation for the change and any relevant considerations,
  especially if they are not obvious from the diff
- Descriptions should convey story and intention rather than simply regurgitating what the change
  does or what can be easily inferred from the diff
  - This is neither always possible nor easy
- Avoid markdown tables to preserve horizontal space and maintain readability

## Lite version

The lite version of the specification makes the following modifications:

- The entire header _should_ be 50 characters or fewer, including the subject, colon, and separating
  space
- Barring the header, each line of the description _should_ be 72 characters or fewer
- Co-authoring _should_ be avoided for both humans and agents
- There _should_ be a non-empty description underneath the header
