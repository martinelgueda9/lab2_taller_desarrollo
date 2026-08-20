"use strict";
import { Router } from "express";
import { authenticateJwt } from "../middlewares/authentication.middleware.js";
import {
  createJugador,
  deleteJugador,
  getJugador,
  getJugadores,
  updateJugador,
} from "../controllers/jugador.controller.js";

const router = Router();

router
  .use(authenticateJwt);

router
  .get("/", getJugadores)
  .get("/detail/", getJugador)
  .post("/", createJugador)
  .patch("/detail/", updateJugador)
  .delete("/detail/", deleteJugador);

export default router;
