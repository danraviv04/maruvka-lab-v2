export type Tool = {
  name: string;
  description: string;
  href: string;
  tags?: string[];
  audience?: string;
};

export const tools: Tool[] = [
  {
    name: 'MSMuTect',
    description: 'Calls indels, alleles, and mutations in microsatellite regions from paired normal and tumor sequencing files.',
    href: 'https://github.com/MaruvkaLab/MSMuTect_4',
  },
  {
    name: 'MSMutSig2',
    description: 'Identifies driver genes in microsatellite-unstable (MSI) cancers from recurrent microsatellite indel mutations.',
    href: 'https://github.com/MaruvkaLab/MSMutSig2',
  },
  {
    name: 'CORAL',
    description: 'Extracts and analyzes point mutations across the evolutionary history of species by comparing their genomes.',
    href: 'https://github.com/MaruvkaLab/CORAL',
  },
];
