import { Injectable } from "@angular/core";
import { GameStateService } from "../../../core/game/game-state.service";
import { createMockGameState } from "./game-state.mock";

@Injectable()
export class DebugGameStateService extends GameStateService
{
  loadMock() : void
  {
    this.setStateForExtension(createMockGameState());
  }
}
