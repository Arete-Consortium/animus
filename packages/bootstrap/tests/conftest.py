"""Pytest configuration and fixtures."""

import gc
import resource

import pytest

# --- OOM protection ---
_MEMORY_LIMIT_GB = 32
try:
    _soft, hard = resource.getrlimit(resource.RLIMIT_AS)
    _limit = _MEMORY_LIMIT_GB * 1024 * 1024 * 1024
    resource.setrlimit(resource.RLIMIT_AS, (_limit, hard))
except (OSError, ValueError):
    pass


@pytest.fixture(autouse=True)
def _force_gc():
    """Force garbage collection after every test to prevent memory accumulation."""
    yield
    gc.collect()


@pytest.fixture(autouse=True)
def _isolate_bootstrap_home(monkeypatch, tmp_path_factory):
    """Keep Bootstrap tests independent of the caller's home directory."""
    home = tmp_path_factory.mktemp("bootstrap-home")
    monkeypatch.setenv("HOME", str(home))
    for name, relative_path in (
        ("CONFIG", ".config"),
        ("DATA", ".local/share"),
        ("STATE", ".local/state"),
        ("CACHE", ".cache"),
    ):
        monkeypatch.setenv(f"XDG_{name}_HOME", str(home / relative_path))

    # These defaults can be captured during test collection, before HOME changes.
    from animus_bootstrap.config import manager
    from animus_bootstrap.daemon.platforms import linux, macos
    from animus_bootstrap.dashboard.routers import logs
    from animus_bootstrap.intelligence.tools.builtin import filesystem

    monkeypatch.setattr(manager, "_CONFIG_DIR", home / ".config" / "animus")
    monkeypatch.setattr(linux, "_UNIT_DIR", home / ".config" / "systemd" / "user")
    monkeypatch.setattr(macos, "_LAUNCH_AGENTS_DIR", home / "Library" / "LaunchAgents")
    monkeypatch.setattr(logs, "_LOG_FILE", home / ".local" / "share" / "animus" / "animus.log")
    monkeypatch.setattr(filesystem, "_DEFAULT_ALLOWED_ROOTS", [str(home)])


@pytest.fixture(autouse=True)
def _isolate_animus_secrets(monkeypatch, tmp_path_factory):
    """Point ANIMUS_SECRETS_FILE at a non-existent path so
    ApiSection's secrets-file fallback cannot leak the developer's
    real ~/.local/share/animus/secrets.env into tests that
    construct ApiSection() without explicit isolation.

    Tests that exercise the secrets-file path explicitly set
    ANIMUS_SECRETS_FILE themselves and override this fixture's
    value via the monkeypatch context they create.
    """
    isolated = tmp_path_factory.mktemp("isolated") / "no-secrets.env"
    monkeypatch.setenv("ANIMUS_SECRETS_FILE", str(isolated))
    monkeypatch.delenv("ANTHROPIC_API_KEY", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)


@pytest.fixture(autouse=True)
def _isolate_runtime_state(monkeypatch, _isolate_animus_secrets, _isolate_bootstrap_home):
    """Keep dashboard and task-store globals from leaking between tests."""
    from animus_bootstrap.config.schema import AnimusConfig
    from animus_bootstrap.dashboard.app import app
    from animus_bootstrap.dashboard.routers.tools import clear_pending_approvals
    from animus_bootstrap.intelligence.proactive.checks import tasks

    original_state = app.state._state.copy()
    app.state.config = AnimusConfig()
    app.state.runtime = None
    monkeypatch.setattr(tasks, "_task_store", None)
    clear_pending_approvals()
    try:
        yield
    finally:
        clear_pending_approvals()
        app.state._state.clear()
        app.state._state.update(original_state)
