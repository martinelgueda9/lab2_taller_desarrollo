"use strict";
import { EntitySchema } from "typeorm";

const JugadorSchema = new EntitySchema({
  name: "Jugador",
  tableName: "jugadores",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: true,
    },
    nombreCompleto: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    rut: {
      type: "varchar",
      length: 12,
      nullable: false,
      unique: true,
    },
    posicion: {
      type: "varchar",
      length: 50,
      nullable: false,
    },
    numeroCamiseta: {
      type: "int",
      nullable: false,
    },
    nacionalidad: {
      type: "varchar",
      length: 100,
      nullable: false,
    },
    fechaNacimiento: {
      type: "date",
      nullable: false,
    },
    createdAt: {
      type: "timestamp with time zone",
      default: () => "CURRENT_TIMESTAMP",
      nullable: false,
    },
    updatedAt: {
      type: "timestamp with time zone",
      default: () => "CURRENT_TIMESTAMP",
      onUpdate: "CURRENT_TIMESTAMP",
      nullable: false,
    },
  },
  indices: [
    {
      name: "IDX_JUGADOR",
      columns: ["id"],
      unique: true,
    },
    {
      name: "IDX_JUGADOR_RUT",
      columns: ["rut"],
      unique: true,
    },
    {
      name: "IDX_JUGADOR_NUMERO",
      columns: ["numeroCamiseta"],
      unique: true,
    },
  ],
});

export default JugadorSchema;
