# Topical Changes Specification

"Topical Changes" is a specification for describing changes for both agents and humans. The
[requirements](#c-requirements) must be met for a given change to meet the specification. The
[recommendations](#d-recommendations) are encouraged to get the most out of it.

## A. Version

`UNRELEASED`

## B. Format

```text
<subject>: <title>

<description>
```

## C. Requirements

1. A description must begin with a header consisting of a non-empty subject, terminating with a
   colon followed by a space and a non-empty title.
2. The subject must contain no whitespace or colons.
3. The subject must be singular, even if multiple domains were affected. Pick the most affected or
   the primary domain. This plays nicely with stack-based development, which will be touched on in
   the [recommendations](#d-recommendations) section.
4. The subject must name a domain or topic. Action labels such as `fix`, `feat`, and `chore` are
   invalid.
5. The title must begin with a present-tense imperative verb, such as `add`, `delete`, `ensure`,
   `enforce`, or `modify`.
6. The entire header must be 50 characters or fewer, including the subject, colon, and separating
   space.
7. Barring the header, each line of the description must be 72 characters or fewer.
8. There must be a non-empty description underneath the header.
9. There must be a blank, empty newline between the header and the description.
10. The subject(s) are dynamically created and not tracked in a fix location. This allows for
    flexibility over time and avoids keeping a subject backlog.
11. Co-authoring is disallowed for both humans and agents.

## D. Recommendations

1. Changes should be independently landable, but can be dependent on descendants in a stack.
2. Changes should be stack-based
3. The subject should identify the domain affected by the change, using terminology appropriate to
   that domain.
4. The description should explain the motivation for the change and any relevant considerations,
   especially if they are not obvious from the diff.
5. Descriptions should convey story and intention rather than simply regurgitating what the change
   does or what can be easily inferred from the diff. This is neither always possible nor easy.
6. Avoid markdown tables to preserve horizontal space and maintain readability.

## E. Lite version

The lite version of the specification makes the following modifications:

- **C.6** The entire header _should_ be 50 characters or fewer, including the subject, colon, and
  separating space.
- **C.7** Barring the header, each line of the description _should_ be 72 characters or fewer.
- **C.8** There _should_ be a non-empty description underneath the header.
- **C.11** Co-authoring _should_ be avoided for both humans and agents.
