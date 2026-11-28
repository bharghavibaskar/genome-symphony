# Genome Symphony

**Every genome has a sound.** An interactive project at the intersection of bioinformatics, creative coding, and music.

## MVP features

- Paste DNA sequences or a FASTA record (A/T/G/C only)
- Analyze nucleotide counts, GC content, and complete codons
- Hear a reproducible original melody generated from codon indices via Web Audio
- Explore responsive visualizations and a codon sequence display
- Run entirely in the browser

**Scientific note:** The music is an *artistic encoding* of biological data, not the literal sound of DNA or a clinical interpretation. Ambiguous nucleotides are rejected. The first 64 complete codons are played.

## Run locally

Open `index.html` in your browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Automated tests

Requires Node.js 20+:

```bash
npm test
```

## Project structure

- `index.html` — main interactive application
- `styles.css` — responsive theme
- `src/sequence.js` — DNA parsing, sequence statistics, deterministic codon mapping
- `src/app.js` — UI interaction and Web Audio playback
- `tests/sequence.test.js` — initial automated checks

## Next milestones

1. Mutation Studio: compare reference and modified DNA sequences.
2. Musical mapping controls and exportable MIDI.
3. Import published sequences from NCBI with accession identifiers and provenance.
4. Accurate codon translation and expanded statistical analysis.
5. Generative artwork synchronized with musical playback.

## License

MIT.
