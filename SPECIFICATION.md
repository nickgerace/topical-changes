# Topical Changes Specification

Topical Changes defines how humans and agents describe changes. The [requirements](#c-requirements)
are mandatory. The [recommendations](#d-recommendations) are optional, but can greatly enhance the
experience when using the specification.

## A. Version

`UNRELEASED`

## B. Format

```text
<subject>: <title>

<body>
```

## C. Requirements

1. A change description must begin with a header consisting of a non-empty subject followed by a
   colon, a space, and a non-empty title.
2. The subject must contain no whitespace or colons.
3. A change must have exactly one subject, even if it affects multiple domains. Choose the primary
   or most affected domain.
4. The subject must name a domain or topic. Action labels such as `fix`, `feat`, and `chore` are
   invalid.
5. The title must begin with a verb in the imperative mood, such as `add`, `delete`, `ensure`,
   `enforce`, or `modify`.
6. The entire header must be 50 characters or fewer, including the subject, colon, and separating
   space.
7. Each line of the body must be 72 characters or fewer.
8. The header must be followed by a non-empty body.
9. A blank line must separate the header from the body.
10. Projects must not maintain a predefined list of subjects.
11. Each change must have exactly one author, whether human or agent.

## D. Recommendations

1. Changes should be independently landable, but can be dependent on descendants in a stack.
2. Changes should be stack-based.
3. Use the terminology of the affected domain when choosing a subject.
4. Explain why the change is needed and any trade-offs that may be unclear from the diff. Convey the
   story and/or intention rather than what can be inferred.
5. Avoid restating what the diff already shows.
6. Avoid Markdown tables to keep lines short and maintain readability.

## E. Lite version

The lite version of the specification makes the following modifications:

- **C.6** The entire header _should_ be 50 characters or fewer, including the subject, colon, and
  separating space.
- **C.7** Each line of the body _should_ be 72 characters or fewer.
- **C.8** The header _should_ be followed by a non-empty body.
- **C.9** If and only if a body is present, a blank line must separate it from the header.
- **C.10** Projects _should_ not maintain a predefined list of subjects.
- **C.11** Each change _should_ have exactly one author, whether human or agent.
