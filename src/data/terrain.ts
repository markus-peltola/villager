export type TerrainType = 'grass' | 'meadow' | 'forest' | 'dirt' | 'water';

export interface TerrainDefinition {
  readonly id: TerrainType;
  readonly label: string;
  readonly description: string;
  readonly buildable: boolean;
  readonly fillColor: number;
  readonly sideColor: number;
  readonly strokeColor: number;
  readonly elevation: number;
}

export const TERRAIN_DEFINITIONS: Readonly<Record<TerrainType, TerrainDefinition>> = {
  grass: {
    id: 'grass',
    label: 'Grassland',
    description: 'Open green ground suitable for huts, houses, and workshops.',
    buildable: true,
    fillColor: 0x6f9e52,
    sideColor: 0x52783b,
    strokeColor: 0x5b8642,
    elevation: 1,
  },
  meadow: {
    id: 'meadow',
    label: 'Fertile Meadow',
    description: 'Rich soil ideal for farming and early settlement plots.',
    buildable: true,
    fillColor: 0x86b15c,
    sideColor: 0x648844,
    strokeColor: 0x70994c,
    elevation: 1,
  },
  dirt: {
    id: 'dirt',
    label: 'Dirt Track',
    description: 'Trodden earth marking the crossroads of the fledgling settlement.',
    buildable: false,
    fillColor: 0xb69567,
    sideColor: 0x8c704a,
    strokeColor: 0x9c7d53,
    elevation: 1,
  },
  forest: {
    id: 'forest',
    label: 'Woodland',
    description: 'Dense timber surrounding the valley; provides wood as the village expands.',
    buildable: false,
    fillColor: 0x436d40,
    sideColor: 0x2f4f2d,
    strokeColor: 0x375c35,
    elevation: 2,
  },
  water: {
    id: 'water',
    label: 'Stream',
    description: 'Fresh valley stream feeding the surrounding lands.',
    buildable: false,
    fillColor: 0x4c89a8,
    sideColor: 0x35647c,
    strokeColor: 0x3e7591,
    elevation: 0,
  },
};
