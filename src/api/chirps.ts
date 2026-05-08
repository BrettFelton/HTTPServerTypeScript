import type { Request, Response } from "express";

import { respondWithJSON, respondWithError } from "./json.js";

export async function handlerChirpsValidate(req: Request, res: Response) {
  type parameters = {
    body: string;
  };

  const params: parameters = req.body;

  const maxChirpLength = 140;
  if (params.body.length > maxChirpLength) {
    respondWithError(res, 400, "Chirp is too long");
    return;
  }

  const profaneWords = ["kerfuffle","sharbert","fornax"];
  const words = params.body.split(" ");
  let finalWords: string[] = [];

  for (let word of words) {
    if (profaneWords.includes(word.toLowerCase()))
    {
      word = "****";
    }
    finalWords.push(word);
  }

  respondWithJSON(res, 200, {
    cleanedBody: finalWords.join(" "),
  });
}
