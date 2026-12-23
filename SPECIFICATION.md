# Topical Commits Specification

"Topical Commits" is a specification for describing commits for both agents and humans.

## Format

```text
<subject>: <title>

<description>
```

## Specification

- A description must begin with a header consisting of a _single_, non-empty subject, terminating
  with a colon followed by a space and a non-empty title
- The subject must contain no whitespace or colons
- The subject must be singular
- The subject should identify the domain affected by the change, using terminology appropriate to
  that domain
- The title must begin with a present-tense imperative verb, such as `add`, `delete`, `ensure`,
  `enforce`, or `modify`
- The entire header must be 50 characters or fewer, including the subject, colon, and separating
  space
- A description must include a non-empty description underneath the title, separated by a blank new
  line
- The description should explain the motivation for the change and any relevant considerations
- Each line of the description must be 72 characters or fewer
- The subject(s) are dynamically created and not tracked in a fix location (allows for flexibility
  for both humans and agents)
