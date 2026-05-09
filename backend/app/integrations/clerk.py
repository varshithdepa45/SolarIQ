"""Clerk integration — JWKS verification + Svix webhook signature checks."""
from app.core.config import settings


class ClerkClient:
    def __init__(self) -> None:
        self.jwks_url = settings.clerk_jwks_url
        self.issuer = settings.clerk_jwt_issuer
        self.webhook_secret = settings.clerk_webhook_secret

    # TODO: cached JWKS fetch + JWT verification.
    # TODO: Svix webhook signature verification (svix.Webhook).
