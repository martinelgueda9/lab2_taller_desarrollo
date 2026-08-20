"use strict";
import Jugador from "../entity/jugador.entity.js";
import { AppDataSource } from "../config/configDb.js";

export async function getJugadorService(query) {
  try {
    const { id, rut, numeroCamiseta } = query;

    const jugadorRepository = AppDataSource.getRepository(Jugador);

    const jugadorFound = await jugadorRepository.findOne({
      where: [{ id: id }, { rut: rut }, { numeroCamiseta: numeroCamiseta }],
    });

    if (!jugadorFound) return [null, "Jugador no encontrado"];

    return [jugadorFound, null];
  } catch (error) {
    console.error("Error al obtener el jugador:", error);
    return [null, "Error interno del servidor"];
  }
}

export async function getJugadoresService() {
  try {
    const jugadorRepository = AppDataSource.getRepository(Jugador);

    const jugadores = await jugadorRepository.find();

    if (!jugadores || jugadores.length === 0) return [null, "No hay jugadores"];

    return [jugadores, null];
  } catch (error) {
    console.error("Error al obtener los jugadores:", error);
    return [null, "Error interno del servidor"];
  }
}

export async function createJugadorService(body) {
  try {
    const jugadorRepository = AppDataSource.getRepository(Jugador);

    const existingJugador = await jugadorRepository.findOne({
      where: [{ rut: body.rut }, { numeroCamiseta: body.numeroCamiseta }],
    });

    if (existingJugador) {
      return [null, "Ya existe un jugador con el mismo rut o número de camiseta"];
    }

    const newJugador = jugadorRepository.create({
      nombreCompleto: body.nombreCompleto,
      rut: body.rut,
      posicion: body.posicion,
      numeroCamiseta: body.numeroCamiseta,
      nacionalidad: body.nacionalidad,
      fechaNacimiento: body.fechaNacimiento,
    });

    const jugadorSaved = await jugadorRepository.save(newJugador);

    return [jugadorSaved, null];
  } catch (error) {
    console.error("Error al crear el jugador:", error);
    return [null, "Error interno del servidor"];
  }
}

export async function updateJugadorService(query, body) {
  try {
    const { id, rut, numeroCamiseta } = query;

    const jugadorRepository = AppDataSource.getRepository(Jugador);

    const jugadorFound = await jugadorRepository.findOne({
      where: [{ id: id }, { rut: rut }, { numeroCamiseta: numeroCamiseta }],
    });

    if (!jugadorFound) return [null, "Jugador no encontrado"];

    const existingJugador = await jugadorRepository.findOne({
      where: [{ rut: body.rut }, { numeroCamiseta: body.numeroCamiseta }],
    });

    if (existingJugador && existingJugador.id !== jugadorFound.id) {
      return [null, "Ya existe un jugador con el mismo rut o número de camiseta"];
    }

    const dataJugadorUpdate = {
      nombreCompleto: body.nombreCompleto,
      rut: body.rut,
      posicion: body.posicion,
      numeroCamiseta: body.numeroCamiseta,
      nacionalidad: body.nacionalidad,
      fechaNacimiento: body.fechaNacimiento,
      updatedAt: new Date(),
    };

    await jugadorRepository.update({ id: jugadorFound.id }, dataJugadorUpdate);

    const jugadorUpdated = await jugadorRepository.findOne({
      where: { id: jugadorFound.id },
    });

    if (!jugadorUpdated) {
      return [null, "Jugador no encontrado después de actualizar"];
    }

    return [jugadorUpdated, null];
  } catch (error) {
    console.error("Error al modificar un jugador:", error);
    return [null, "Error interno del servidor"];
  }
}

export async function deleteJugadorService(query) {
  try {
    const { id, rut, numeroCamiseta } = query;

    const jugadorRepository = AppDataSource.getRepository(Jugador);

    const jugadorFound = await jugadorRepository.findOne({
      where: [{ id: id }, { rut: rut }, { numeroCamiseta: numeroCamiseta }],
    });

    if (!jugadorFound) return [null, "Jugador no encontrado"];

    const jugadorDeleted = await jugadorRepository.remove(jugadorFound);

    return [jugadorDeleted, null];
  } catch (error) {
    console.error("Error al eliminar un jugador:", error);
    return [null, "Error interno del servidor"];
  }
}
