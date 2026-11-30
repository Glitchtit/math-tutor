// Pre-scripted highlights for the lectures: what lights up on the board, and at which spoken phrase.
// { 'module/lesson': { 'spoken line': [[phrase, target], …] } }. The phrase is a run of words from the line
// (matched in order: each cue after the previous one); the target is what lights while it is said:
//   'Va', 'Vrms', 'ω', 'Xd′'…   a symbol of the formula being talked about (its whole name: base, subscript,
//                               primes), every copy of it; 'Va#2' only the 2nd copy in reading order
//   'j 20'                      consecutive symbols (here the j standing before 20)
//   'fig:Z1', 'fig:−j20Ω'       a label in a drawing on the board (spaces dropped) and the part drawn next to it
//   'fig:source#1'              the 1st source (circle) of the newest drawing, in reading order
// or a list of targets. A line without an entry lights nothing. One file per module in ./cues/.
import ee_foundations_a from './cues/ee-foundations-a.js';
import ee_foundations_b from './cues/ee-foundations-b.js';
import ee_ac_power from './cues/ee-ac-power.js';
import ee_control from './cues/ee-control.js';
import ee_distribution from './cues/ee-distribution.js';
import ee_intro from './cues/ee-intro.js';
import ee_nodal from './cues/ee-nodal.js';
import ee_phasors from './cues/ee-phasors.js';
import ee_symmetrical from './cues/ee-symmetrical.js';
import ee_sync_machine from './cues/ee-sync-machine.js';
import ee_thevenin from './cues/ee-thevenin.js';
import ee_three_phase from './cues/ee-three-phase.js';
import ee_transfer from './cues/ee-transfer.js';
import ee_transformer from './cues/ee-transformer.js';

export default Object.assign({}, ee_foundations_a, ee_foundations_b, ee_ac_power, ee_control, ee_distribution, ee_intro, ee_nodal, ee_phasors, ee_symmetrical, ee_sync_machine, ee_thevenin, ee_three_phase, ee_transfer, ee_transformer);
