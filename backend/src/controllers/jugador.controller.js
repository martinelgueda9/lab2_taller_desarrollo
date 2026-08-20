"use strict";
import {
  createJugadorService,
  deleteJugadorService,
  getJugadorService,
  getJugadoresService,
  updateJugadorService,
} from "../services/jugador.service.js";
import {
  jugadorBodyValidation,
  jugadorQueryValidation,
} from "../validations/jugador.validation.js";
import {
  handleErrorClient,
  handleErrorServer,
  handleSuccess,
} from "../handlers/responseHandlers.js";

export async function getJugador(req, res) {
  try {
    const { id, rut, numeroCamiseta } = req.query;

    const { error } = jugadorQueryValidation.validate({ id, rut, numeroCamiseta });

    if (error) return handleErrorClient(res, 400, error.message);

    const [jugador, errorJugador] = await getJugadorService({ id, rut, numeroCamiseta });

    if (errorJugador) return handleErrorClient(res, 404, errorJugador);

    handleSuccess(res, 200, "Jugador encontrado", jugador);
  } catch (error) {
    handleErrorServer(res, 500, error.message);
  }
}

export async function getJugadores(req, res) {
  try {
    const [jugadores, errorJugadores] = await getJugadoresService();

    if (errorJugadores) return handleErrorClient(res, 404, errorJugadores);

    jugadores.length === 0
      ? handleSuccess(res, 204)
      : handleSuccess(res, 200, "Jugadores encontrados", jugadores);
  } catch (error) {
    handleErrorServer(res, 500, error.message);
  }
}

export async function createJugador(req, res) {
  try {
    const { body } = req;

    const { error: bodyError } = jugadorBodyValidation.validate(body);

    if (bodyError) {
      return handleErrorClient(
        res,
        400,
        "Error de validación en los datos enviados",
        bodyError.message,
      );
    }

    const [jugador, jugadorError] = await createJugadorService(body);

    if (jugadorError) return handleErrorClient(res, 400, "Error creando al jugador", jugadorError);

    handleSuccess(res, 201, "Jugador creado correctamente", jugador);
  } catch (error) {
    handleErrorServer(res, 500, error.message);
  }
}

export async function updateJugador(req, res) {
  try {
    const { id, rut, numeroCamiseta } = req.query;
    const { body } = req;

    const { error: queryError } = jugadorQueryValidation.validate({
      id,
      rut,
      numeroCamiseta,
    });

    if (queryError) {
      return handleErrorClient(
        res,
        400,
        "Error de validación en la consulta",
        queryError.message,
      );
    }

    const { error: bodyError } = jugadorBodyValidation.validate(body);

    if (bodyError)
      return handleErrorClient(
        res,
        400,
        "Error de validación en los datos enviados",
        bodyError.message,
      );

    const [jugador, jugadorError] = await updateJugadorService(
      { id, rut, numeroCamiseta },
      body,
    );

    if (jugadorError) return handleErrorClient(res, 400, "Error modificando al jugador", jugadorError);

    handleSuccess(res, 200, "Jugador modificado correctamente", jugador);
  } catch (error) {
    handleErrorServer(res, 500, error.message);
  }
}

export async function deleteJugador(req, res) {
  try {
    const { id, rut, numeroCamiseta } = req.query;

    const { error: queryError } = jugadorQueryValidation.validate({
      id,
      rut,
      numeroCamiseta,
    });

    if (queryError) {
      return handleErrorClient(
        res,
        400,
        "Error de validación en la consulta",
        queryError.message,
      );
    }

    const [jugadorDelete, errorJugadorDelete] = await deleteJugadorService({
      id,
      rut,
      numeroCamiseta,
    });

    if (errorJugadorDelete) return handleErrorClient(res, 404, "Error eliminando al jugador", errorJugadorDelete);

    handleSuccess(res, 200, "Jugador eliminado correctamente", jugadorDelete);
  } catch (error) {
    handleErrorServer(res, 500, error.message);
  }
}
