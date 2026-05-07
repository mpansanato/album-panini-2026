import type { Sticker } from '@/types';
import mex from './stickers/mex.json';
import rsa from './stickers/rsa.json';
import kor from './stickers/kor.json';
import cze from './stickers/cze.json';
import can from './stickers/can.json';
import bih from './stickers/bih.json';
import qat from './stickers/qat.json';
import sui from './stickers/sui.json';
import bra from './stickers/bra.json';
import mar from './stickers/mar.json';
import hai from './stickers/hai.json';
import sco from './stickers/sco.json';
import usa from './stickers/usa.json';
import par from './stickers/par.json';
import aus from './stickers/aus.json';
import tur from './stickers/tur.json';
import ger from './stickers/ger.json';
import cuw from './stickers/cuw.json';
import civ from './stickers/civ.json';
import ecu from './stickers/ecu.json';
import ned from './stickers/ned.json';
import jpn from './stickers/jpn.json';
import swe from './stickers/swe.json';
import tun from './stickers/tun.json';
import bel from './stickers/bel.json';
import egy from './stickers/egy.json';
import irn from './stickers/irn.json';
import nzl from './stickers/nzl.json';
import esp from './stickers/esp.json';
import cpv from './stickers/cpv.json';
import ksa from './stickers/ksa.json';
import uru from './stickers/uru.json';
import fra from './stickers/fra.json';
import sen from './stickers/sen.json';
import irq from './stickers/irq.json';
import nor from './stickers/nor.json';
import arg from './stickers/arg.json';
import alg from './stickers/alg.json';
import aut from './stickers/aut.json';
import jor from './stickers/jor.json';
import por from './stickers/por.json';
import cod from './stickers/cod.json';
import uzb from './stickers/uzb.json';
import col from './stickers/col.json';
import eng from './stickers/eng.json';
import cro from './stickers/cro.json';
import gha from './stickers/gha.json';
import pan from './stickers/pan.json';
import fwc from './stickers/fwc.json';
import cc from './stickers/cc.json';

export const TEAM_STICKERS: Sticker[] = [
  ...mex, ...rsa, ...kor, ...cze, ...can, ...bih, ...qat, ...sui,
  ...bra, ...mar, ...hai, ...sco, ...usa, ...par, ...aus, ...tur,
  ...ger, ...cuw, ...civ, ...ecu, ...ned, ...jpn, ...swe, ...tun,
  ...bel, ...egy, ...irn, ...nzl, ...esp, ...cpv, ...ksa, ...uru,
  ...fra, ...sen, ...irq, ...nor, ...arg, ...alg, ...aut, ...jor,
  ...por, ...cod, ...uzb, ...col, ...eng, ...cro, ...gha, ...pan,
] as Sticker[];

export const EXTRA_STICKERS: Sticker[] = [
  ...(fwc as Sticker[]),
  ...(cc as Sticker[]),
];

export const ALL_STICKERS: Sticker[] = [...TEAM_STICKERS, ...EXTRA_STICKERS];

export const STICKER_MAP = new Map<string, Sticker>(
  ALL_STICKERS.map(s => [s.id, s])
);
