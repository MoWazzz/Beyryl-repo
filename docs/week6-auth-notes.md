# Week 6 — Authentication & Authorization Notes

## What is authentication?

Authentication is the process of verifying **who a user is**.

For example, when a user logs in, the authentication system verifies their
identity and establishes that they are a particular user.

This application does not currently use Auth0. Authentication is implemented locally using NestJS JwtService, bcrypt, and JWT bearer tokens.

---

## What is authorization?

Authorization is the process of determining **what an authenticated user is
allowed to do**.

Authentication answers:

> Who are you?

Authorization answers:

> What are you allowed to access?

For example, a user may be authenticated but not have permission to delete
another user's account.

---

## What is a JWT?

JWT stands for **JSON Web Token**.

A JWT is a compact token containing claims about a user or the token itself.
It can be sent with API requests so that the backend can verify the request's
identity and claims.

A JWT commonly has three parts:

- Header
- Payload
- Signature

The payload can contain claims such as a user's identity, issuer, audience,
or permissions.

The signature allows the backend to verify that the token has not been
modified and was issued by a trusted authority.

---

## What is a bearer token?

A bearer token is a token that is presented by the client to authenticate a
request.

It is commonly sent in the HTTP `Authorization` header:

```http
Authorization: Bearer <token>
