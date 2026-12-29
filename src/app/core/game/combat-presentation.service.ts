import { Injectable, signal } from "@angular/core";
import { CombatResult, DiceRoll, RollPhase } from "./models/combat.model";
import { sleep } from "../helpers/async.util";

const MIN_ROLL_MS = 1200;
const SETTLE_MS = 600;

@Injectable({ providedIn: 'root' })
export class CombatPresentationService
{
  private phaseSig = signal<RollPhase>('idle');
  private rollsSig = signal<DiceRoll | null>(null);
  private resultSig = signal<CombatResult | null>(null);

  private startedAt = 0;
  private epoch = 0;

  readonly phase = this.phaseSig.asReadonly();
  readonly rolls = this.rollsSig.asReadonly();
  readonly result = this.resultSig.asReadonly();

  startRolling(): void
  {
    if (this.phaseSig() === 'rolling')
      return;

    this.rollsSig.set(null);
    this.resultSig.set(null);
    this.startedAt = performance.now();
    this.phaseSig.set('rolling');
  }

  async settle(rolls: DiceRoll): Promise<void>
  {
    if (this.phaseSig() !== 'rolling')
      this.startRolling();

    const epoch = this.epoch;

    await sleep(Math.max(0, MIN_ROLL_MS - (performance.now() - this.startedAt)));

    if (epoch !== this.epoch)
      return;

    this.rollsSig.set(rolls);
    this.phaseSig.set('settled');
    await sleep(SETTLE_MS);
  }

  showResult(result: CombatResult): void
  {
    this.resultSig.set(result);
  }

  reset(): void
  {
    this.epoch++;
    this.phaseSig.set('idle');
    this.rollsSig.set(null);
    this.resultSig.set(null);
  }
}
