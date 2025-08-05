# Error Handling Standards

## Overview

This document outlines the error handling standards followed by the DryRun Hackathon project's API. All errors returned by the API follow the Problem Details specification (RFC7807).

## Error Response Format

All error responses:

- Use the `application/problem+json` content type in the HTTP Content-Type header
- Structure errors as Problem Details objects
- Return appropriate HTTP status codes that match the `status` field in the response

## Problem Details Object Fields

| Field      | Type   | Required           | Description                                             |
| ---------- | ------ | ------------------ | ------------------------------------------------------- |
| `type`     | string | Required           | URI reference identifying the problem type              |
| `title`    | string | Highly Recommended | Short human-readable summary of the problem             |
| `status`   | number | Highly Recommended | The HTTP status code for this occurrence                |
| `detail`   | string | Optional           | Human-readable explanation of the specific problem      |
| `instance` | string | Optional           | URI reference identifying the specific error occurrence |

### Extended Fields

The API may include additional fields in error responses:

| Field     | Type   | Description                                   |
| --------- | ------ | --------------------------------------------- |
| `traceId` | string | Identifier for tracing the error in logs      |
| `params`  | array  | Parameters being used when the error occurred |

## HTTP Status Codes

The API uses standard HTTP status codes to indicate the success or failure of requests:

- `2xx` - Success

  - `200 OK` - Request was successful
  - `201 Created` - Resource was successfully created
  - `204 No Content` - Request was successful but no content is returned

- `4xx` - Client errors

  - `400 Bad Request` - Invalid request parameters
  - `401 Unauthorized` - Missing or invalid authentication
  - `403 Forbidden` - Authenticated user lacks permissions
  - `404 Not Found` - Resource not found
  - `409 Conflict` - Request conflicts with the current state of the resource

- `5xx` - Server errors
  - `500 Internal Server Error` - Unexpected server error
  - `503 Service Unavailable` - Service temporarily unavailable

## Error Examples

### Simple Error Response

```json
{
  "type": "https://example.com/probs/out-of-credit",
  "title": "You do not have enough credit.",
  "status": 403,
  "detail": "Your current balance is 30, but that costs 50.",
  "instance": "/account/12345/msgs/abc"
}
```

### Error Response With Extensions

```json
{
  "type": "https://example.com/probs/out-of-credit",
  "title": "You do not have enough credit.",
  "status": 403,
  "detail": "Your current balance is 30, but that costs 50.",
  "instance": "/account/12345/msgs/abc",
  "traceId": "7kHPSP_X0W1R0fo5h0fG",
  "balance": 30,
  "accounts": [
    {
      "owner": 587,
      "path": "/account/12345"
    },
    {
      "owner": 587,
      "path": "/account/67890"
    }
  ]
}
```

## Common Error Types

| Error Type            | URI                                    | Description                            |
| --------------------- | -------------------------------------- | -------------------------------------- |
| Authentication Failed | https://example.com/errors/auth-failed | User authentication failed             |
| Validation Error      | https://example.com/errors/validation  | Request validation failed              |
| Resource Not Found    | https://example.com/errors/not-found   | Requested resource does not exist      |
| Permission Denied     | https://example.com/errors/forbidden   | User lacks required permissions        |
| Internal Error        | https://example.com/errors/internal    | Server encountered an unexpected error |
