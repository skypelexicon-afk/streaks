const activeUsers = new Map();

export function trackActiveUsers(req, res, next) {
    const sessionId = req.sessionID || req.headers['x-session-id'];
    if (!sessionId) return next();

    activeUsers.set(sessionId, Date.now());

    // Remove users inactive for 5 minutes
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    for (const [id, lastActive] of activeUsers.entries()) {
        if (lastActive < fiveMinutesAgo) activeUsers.delete(id);
    }

    next();
}

export function getActiveUserCount() {
    return activeUsers.size;
}