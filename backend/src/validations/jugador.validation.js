"use strict";
import Joi from "joi";

export const jugadorQueryValidation = Joi.object({
  id: Joi.number()
    .integer()
    .positive()
    .messages({
      "number.base": "El id debe ser un número.",
      "number.integer": "El id debe ser un número entero.",
      "number.positive": "El id debe ser un número positivo.",
    }),
  rut: Joi.string()
    .min(9)
    .max(12)
    .pattern(/^(?:(?:[1-9]\d{0}|[1-2]\d{1})(\.\d{3}){2}|[1-9]\d{6}|[1-2]\d{7}|29\.999\.999|29999999)-[\dkK]$/)
    .messages({
      "string.empty": "El rut no puede estar vacío.",
      "string.base": "El rut debe ser de tipo string.",
      "string.min": "El rut debe tener como mínimo 9 caracteres.",
      "string.max": "El rut debe tener como máximo 12 caracteres.",
      "string.pattern.base": "Formato rut inválido, debe ser xx.xxx.xxx-x o xxxxxxxx-x.",
    }),
  numeroCamiseta: Joi.number()
    .integer()
    .min(1)
    .max(99)
    .messages({
      "number.base": "El número de camiseta debe ser un número.",
      "number.integer": "El número de camiseta debe ser un número entero.",
      "number.min": "El número de camiseta debe ser al menos 1.",
      "number.max": "El número de camiseta debe ser como máximo 99.",
    }),
})
  .or("id", "rut", "numeroCamiseta")
  .unknown(false)
  .messages({
    "object.unknown": "No se permiten propiedades adicionales.",
    "object.missing":
      "Debes proporcionar al menos un parámetro: id, rut o numeroCamiseta.",
  });

export const jugadorBodyValidation = Joi.object({
  nombreCompleto: Joi.string()
    .min(5)
    .max(255)
    .pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .messages({
      "string.empty": "El nombre completo no puede estar vacío.",
      "string.base": "El nombre completo debe ser de tipo string.",
      "string.min": "El nombre completo debe tener como mínimo 5 caracteres.",
      "string.max": "El nombre completo debe tener como máximo 255 caracteres.",
      "string.pattern.base":
        "El nombre completo solo puede contener letras y espacios.",
    }),
  rut: Joi.string()
    .min(9)
    .max(12)
    .pattern(/^(?:(?:[1-9]\d{0}|[1-2]\d{1})(\.\d{3}){2}|[1-9]\d{6}|[1-2]\d{7}|29\.999\.999|29999999)-[\dkK]$/)
    .messages({
      "string.empty": "El rut no puede estar vacío.",
      "string.base": "El rut debe ser de tipo string.",
      "string.min": "El rut debe tener como mínimo 9 caracteres.",
      "string.max": "El rut debe tener como máximo 12 caracteres.",
      "string.pattern.base": "Formato rut inválido, debe ser xx.xxx.xxx-x o xxxxxxxx-x.",
    }),
  posicion: Joi.string()
    .valid("Portero", "Defensa", "Mediocampista", "Delantero")
    .messages({
      "string.base": "La posición debe ser de tipo string.",
      "any.only": "La posición debe ser una de: Portero, Defensa, Mediocampista, Delantero.",
    }),
  numeroCamiseta: Joi.number()
    .integer()
    .min(1)
    .max(99)
    .messages({
      "number.base": "El número de camiseta debe ser un número.",
      "number.integer": "El número de camiseta debe ser un número entero.",
      "number.min": "El número de camiseta debe ser al menos 1.",
      "number.max": "El número de camiseta debe ser como máximo 99.",
    }),
  nacionalidad: Joi.string()
    .min(3)
    .max(100)
    .pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .messages({
      "string.empty": "La nacionalidad no puede estar vacía.",
      "string.base": "La nacionalidad debe ser de tipo string.",
      "string.min": "La nacionalidad debe tener como mínimo 3 caracteres.",
      "string.max": "La nacionalidad debe tener como máximo 100 caracteres.",
      "string.pattern.base":
        "La nacionalidad solo puede contener letras y espacios.",
    }),
  fechaNacimiento: Joi.date()
    .max("now")
    .messages({
      "date.base": "La fecha de nacimiento debe ser una fecha válida.",
      "date.max": "La fecha de nacimiento no puede ser una fecha futura.",
    }),
})
  .or(
    "nombreCompleto",
    "rut",
    "posicion",
    "numeroCamiseta",
    "nacionalidad",
    "fechaNacimiento",
  )
  .unknown(false)
  .messages({
    "object.unknown": "No se permiten propiedades adicionales.",
    "object.missing":
      "Debes proporcionar al menos un campo: nombreCompleto, rut, posicion, numeroCamiseta, nacionalidad o fechaNacimiento.",
  });
