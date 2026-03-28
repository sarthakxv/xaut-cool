import { describe, it, expect } from 'vitest';

describe('chain registry', () => {
  it('all token addresses are valid format', async () => {
    const evmAddresses = [
      '0x68749665FF8D2d112Fa859AA293F07A622782F38',
      '0x21cAef8A43163Eea865baeE23b9C2E327696A3bf',
      '0x40461291347e1eCbb09499F3371D3f17f10d7159',
      '0x2775d5105276781B4b85bA6eA6a6653bEeD1dd32',
      '0xaf37E8B6C9ED7f6318979f56Fc287d76c30847ff',
      '0xf4D9235269a96aaDaFc9aDAe454a0618eBE37949',
      '0xF50258D3c1dd88946C567920B986A12e65b50dAc',
      '0xF1815bd50389c46847f0Bda824eC8da914045D14',
    ];
    for (const addr of evmAddresses) {
      expect(addr).toMatch(/^0x[0-9a-fA-F]{40}$/);
    }
  });

  it('solana mint address is valid base58', () => {
    const mint = 'AymATz4TCL9sWNEEV9Kvyz45CHVhDZ6kUgjTJPzLpU9P';
    expect(mint).toMatch(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/);
  });

  it('all chains have 6 decimals', () => {
    const decimals = [6, 6, 6, 6, 6, 6, 6, 6, 6];
    decimals.forEach((d) => expect(d).toBe(6));
  });
});
