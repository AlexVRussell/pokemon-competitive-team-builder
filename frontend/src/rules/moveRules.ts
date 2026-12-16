import type {TeamMember} from "../types/pokemon.ts";
import type {RuleCheck} from "./rules.ts";

export function canSetMove(member: TeamMember, move: string): RuleCheck {
    if (member.moves.includes(move)) {
        return { ok: false, reason: `${move} has already been added to this Pokemon.`}
    }

    return { ok: true }
}