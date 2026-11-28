const assert = require("node:assert/strict");
const test = require("node:test");
const {normalizeSequence,analyzeSequence,codonToNote} = require("../src/sequence.js");

test("accepts DNA with whitespace and a FASTA header",()=>assert.equal(normalizeSequence(">example gene\nATG GCT\nTTC"),"ATGGCTTTC"));
test("rejects invalid or ambiguous bases",()=>assert.throws(()=>normalizeSequence("ATGN"),/Only A, T, G and C/));
test("rejects empty input",()=>assert.throws(()=>normalizeSequence(""),/Enter a DNA/));
test("calculates metrics and complete codons",()=>{
  const a=analyzeSequence("ATGGCTTTCGAGCCATAG");
  assert.equal(a.length,18);
  assert.equal(a.gc,50);
  assert.equal(a.codons.length,6);
  assert.equal(a.trailingBases,0);
});
test("reports trailing incomplete codon",()=>{const a=analyzeSequence("ATGA");assert.deepEqual(a.codons,["ATG"]);assert.equal(a.trailingBases,1)});
test("maps codons deterministically to pitches",()=>{const n=codonToNote("ATG");assert.ok(n.frequency>0);assert.deepEqual(n,codonToNote("ATG"))});
