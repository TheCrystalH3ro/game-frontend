import { errorKeyFor } from "../../../core/api/api-error";

const GAME_REJECTIONS = new Set(
[
  'not_your_turn',
  'awaiting_attack',
  'not_awaiting_attack',
  'awaiting_loot_choice',
  'not_awaiting_loot_choice',
  'game_finished',
  'movement_blocked',
  'not_in_session',
  'timeout',
  'network_error',
  'inventory_full',
  'invalid_discard',
  'nothing_to_pick_up',
  'no_chest',
  'no_key'
]);

export const rejectionKey = (reason: string): string =>
  GAME_REJECTIONS.has(reason) ? `game.rejection.${reason}` : errorKeyFor(reason);
