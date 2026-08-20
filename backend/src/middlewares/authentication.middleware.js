"use strict";
import passport from "passport";
import {
  handleErrorClient,
  handleErrorServer,
} from "../handlers/responseHandlers.js";

export function authenticateJwt(req, res, next) {
  passport.authenticate("jwt", { session: false }, (err, user, info) => {
    if (err) {
      return handleErrorServer(
        res,
        500,
        "Error de autenticación en el servidor"
      );
    }

    if (!user) {
      const clientIp = req.ip || req.connection.remoteAddress;
      console.warn(`Intento de acceso no autorizado desde IP: ${clientIp} a ${req.originalUrl}`);

      if (info && info.name === "TokenExpiredError") {
        return handleErrorClient(
          res,
          401,
          "El token ha expirado, por favor inicia sesión nuevamente",
          { expired: true }
        );
      }

      return handleErrorClient(
        res,
        401,
        "No tienes permiso para acceder a este recurso",
        { info: info ? info.message : "No se encontró el usuario" }
      );
    }

    req.user = user;
    next();
  })(req, res, next);
}