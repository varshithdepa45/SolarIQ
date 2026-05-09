"""Auth dependency — verifies Clerk-issued JWTs against Clerk's JWKS.

Usage in a route:

    from fastapi import Depends
    from app.core.security import CurrentUser, get_current_user

    @router.get("/me")
    async def me(user: CurrentUser = Depends(get_current_user)):
        return user
"""
from dataclasses import dataclass

from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

# NOTE: full JWKS verification is intentionally stubbed for the scaffold.
# Wire it to `python-jose` + Clerk's JWKS in the auth integration step.

bearer_scheme = HTTPBearer(auto_error=False)


@dataclass(frozen=True)
class CurrentUser:
    id: str          # Clerk user id (e.g. "user_2abc...")
    email: str | None = None
    org_id: str | None = None


async def get_current_user(
    request: Request,  # noqa: ARG001
    creds: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> CurrentUser:
    if creds is None or not creds.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing bearer token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # TODO: verify creds.credentials against settings.clerk_jwks_url
    # and extract sub/email/org_id claims.
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Clerk JWT verification not yet wired",
    )
