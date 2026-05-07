import { Trail } from "../models/trail.js";

/**
 * Función para crear una nueva ruta de senderismo.
 * 
 * @param req request body con la información de la ruta a crear
 * @param res response con el resultado de la operación
 * @returns una nueva ruta creada o un error si la ruta ya existe o si hay un error de validación
 */
export const createTrail = async (req:any, res:any) => {
  try {
    const trail = new Trail(req.body);
    await trail.save();
    return res.status(201).json(trail);
  }
  catch (error: unknown) {
    if (error instanceof Error) {
      if (error.message.includes("duplicate key")) { 
        return res.status(409).send({error: "La ruta ya existe"});
      }
      if (error.name === "ValidationError") {
        return res.status(400).send(error.message);
      }
    }
    return res.status(500).send({error: "Error interno del servidor"});
  }
}

/**
 * Función para filtrar una rutas de senderismo por su  dificultad y pais.
 * 
 * @param req request query con la información
 * @param res response con el resultado de la operación
 * @returns las rutas encontradas o error si no se encuentra ninguna
 */
export const getTrails = async (req:any, res:any) => {
  try {
    const { difficulty, country } = req.query;
    const filter: any = {};
    if (difficulty) filter.difficulty = difficulty;
    if (country) filter["location.country"] = country;
    const trails = await Trail.find(filter);
    if (!trails) return res.status(404).send({error: "No se encontraron resultados"});
    return res.status(200).json(trails);
  }
  catch (error) {
    return res.status(500).send({error: "Error interno del servidor"});
  }
}

/**
 * Función para filtrar una ruta de senderismo por su id.
 * 
 * @param req request param con el id de la ruta
 * @param res response con el resultado de la operación
 * @returns la ruta encontrada o error si no se encuentra
 */
export const getTrailById = async (req:any, res:any) => {
  try {
    const { id } = req.params;
    const trail = await Trail.findById(id);
    if (!trail) return res.status(404).send({error: "No se encontraron resultados"});
    return res.status(200).json(trail);
  }
  catch (error) {
return res.status(500).send({error: "Error interno del servidor"});
  }
}

/**
 * Función para modificar una ruta de senderismo por su id.
 * 
 * @param req request param, con el id de la ruta, y  body con los campos a modificar
 * @param res response con el resultado de la operación
 * @returns la ruta modificada o error si se intenta modificar createdAt o no se encuentra la ruta
 */
export const updateTrailById = async (req:any, res:any) => {
  try {
  const { id } = req.params;
  if (req.body.createdAt) return res.status(400).send({error: "No se puede modificar el campo createdAt"});
  const update = await Trail.findOneAndUpdate (
    {_id: id},
      req.body,
      { returnDocument: "after", runValidators: true }
    );
    if (!update) {
        return res.status(404).send({ error: "No encontrado" });
      }
    res.send(update);
  }
  catch (error: unknown) {
    if (error instanceof Error) {
      if (error.message.includes("duplicate key")) { 
        return res.status(409).send({error: "La ruta ya existe"});
      }
      if (error.name === "ValidationError") {
        return res.status(400).send(error.message);
      }
    }
    return res.status(500).send({error: "Error interno del servidor"});
  }
}

/**
 * Función para eliminar una ruta de senderismo por su id.
 * 
 * @param req request param con el id de la ruta
 * @param res response con el resultado de la operación
 * @returns la ruta eliminada o error si no se encuentra
 */
export const deleteTrailById = async (req:any, res:any) =>{
  try {
    const { id } = req.params;
    const trail = await Trail.findByIdAndDelete(id);
    if (!trail) return res.status(404).send({error: "No se encontraron resultados"});
    return res.status(200).json(trail);
  }
  catch (error) {
    return res.status(500).send({error: "Error interno del servidor"});
  } 
};