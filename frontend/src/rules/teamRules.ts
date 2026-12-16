import type { PokemonSpecies, TeamMember } from "../types/pokemon";
import type { RuleCheck} from "./rules";

export function canAddToTeam(team: TeamMember[], species: PokemonSpecies): RuleCheck {
    // Magic number, but given pokemon has always had a maximum of 6 pokemon in a party i am not worried.
    if (team.length >= 6 && team.some(member => member.species.name === species.name)) {
        return { ok: false, reason: `Your team is full (6/6) and ${species.name} is already in the team` }
    }
    if (team.length >= 6) {
        return { ok: false, reason: "Your team is full (6/6)" }
    }
    if (team.some(member => member.species.name === species.name)) {
        return { ok: false, reason: `${species.name} is already in the team` }
    }

    return { ok: true }
}
