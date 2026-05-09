"""Service layer — pure business logic, no FastAPI / SQL imports leaking out.

A service receives:
  - injected repositories (DB access)
  - injected integrations (3rd-party clients)
…and returns plain Python / Pydantic objects.

This keeps services unit-testable without spinning up a request or DB.
"""
