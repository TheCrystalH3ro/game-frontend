import { environment } from "../../environments/environment";
import { GameStateService } from "../core/game/game-state.service";
import { DebugGameStateService } from "./core/game/game-state.debug.service";

export const debugProviders = environment.enableDebugTools
  ? [{provide: GameStateService, useClass: DebugGameStateService}]
  : []
