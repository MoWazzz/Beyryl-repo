export function auth(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = typeof authHeader === "string" ? authHeader.trim() : "";

    if (token.toLowerCase().startsWith("bearer ") && token.slice(7).trim() === "my-secret-token") {
        return next();
    }

    return res.status(401).json({
        message: "Unauthorized"
    });
}