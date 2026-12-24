import { z } from 'zod'

export const OUTDATED_PAGE = 'Recharge la page et réessaie.'

// La version lue par l'utilisateur permet de savoir si un autre membre a modifié l'élément depuis
export const versionSchema = z.int(OUTDATED_PAGE).positive(OUTDATED_PAGE)
