/* Pure DNA analysis and deterministic artistic codon mapping. No clinical interpretation. */
(function (root) {
  "use strict";
  const BASES = "ATGC";
  const SAMPLE = "ATGGCTTTCGAGCCATAG";
  const SCALE = [0,2,4,5,7,9,11,12,14,16,17,19,21,23,24,26];
  function normalizeSequence(input) {
    if (typeof input !== "string") throw new TypeError("Sequence must be text");
    const lines = input.trim().split(/\r?\n/);
    const body = lines.filter(line => !line.trim().startsWith(">")).join("").replace(/\s+/g,"").toUpperCase();
    if (!body) throw new Error("Enter a DNA sequence first.");
    if (!/^[ATGC]+$/.test(body)) throw new Error("Only A, T, G and C are supported. Remove ambiguous or invalid characters.");
    if (body.length > 30000) throw new Error("Maximum input is 30,000 nucleotides.");
    return body;
  }
  function analyzeSequence(input) {
    const sequence = normalizeSequence(input);
    const counts = Object.fromEntries([...BASES].map(base => [base, sequence.split(base).length-1]));
    const codons = sequence.match(/.{3}/g) || [];
    const completeCodons = codons.filter(codon => codon.length === 3);
    return {sequence,length:sequence.length,counts,gc:100*(counts.G+counts.C)/sequence.length,codons:completeCodons,trailingBases:sequence.length%3};
  }
  function codonToNote(codon) {
    if (!/^[ATGC]{3}$/.test(codon)) throw new Error("Expected an unambiguous DNA codon.");
    const index = [...codon].reduce((n,base) => n*4+BASES.indexOf(base),0);
    const semitone = SCALE[index % SCALE.length] + 12*Math.floor(index/SCALE.length);
    return {codon,frequency:220*Math.pow(2,semitone/12),index};
  }
  const api = {SAMPLE,BASES,normalizeSequence,analyzeSequence,codonToNote};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.GenomeSymphony = api;
})(typeof window !== "undefined" ? window : null);
