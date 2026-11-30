function isAuthenticated(req, res, next) {
  if (!req.session.user) {
    return res
      .status(401)
      .send({ errorMessage: "You are not authorized for this" });
  }

  next();
}

export default isAuthenticated;
