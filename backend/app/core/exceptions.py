"""Domain exceptions — caught by FastAPI handlers and mapped to HTTP responses."""


class HelioMindError(Exception):
    """Base class for all domain errors."""


class NotFoundError(HelioMindError):
    """Resource not found."""


class ValidationFailedError(HelioMindError):
    """User-supplied input failed business validation."""


class IntegrationError(HelioMindError):
    """A third-party service (Cloudinary, weather, Clerk) returned an error."""


class MLPipelineError(HelioMindError):
    """The ML inference pipeline failed."""
