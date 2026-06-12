from django.db.models import Q
from django.utils import timezone


def session_has_ended(session, now=None) -> bool:
    if now is None:
        now = timezone.now()
    today = now.date()
    if session.session_date < today:
        return True
    if session.session_date == today and session.end_time <= now.time():
        return True
    return False


def session_ended_q(prefix=""):
    now = timezone.now()
    today = now.date()
    current_time = now.time()

    p = f"{prefix}__" if prefix else ""

    return Q(**{f"{p}session_date__lt": today}) | (
        Q(**{f"{p}session_date": today}) & Q(**{f"{p}end_time__lte": current_time})
    )