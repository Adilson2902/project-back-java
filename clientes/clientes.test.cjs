const { test } = require("node:test");
const assert = require("node:assert/strict");
const { run, spec, csv, select } = require("./clientes.js");

test("cenário inicial e exportação do recorte", () => {
  const data=run();
  assert.equal(Object.keys(data.metrics).length,6);
  assert.ok(data.rows.some(row=>typeof row[spec.measure]==="number"));
  const original=structuredClone(data.rows);
  const sorted=select(data.rows,"",0,-1);
  assert.deepEqual(data.rows,original);
  assert.equal(sorted.length,original.length);
  assert.ok(csv(data.cols,sorted).startsWith("\uFEFF"));
  assert.match(csv(["A"],[["=teste"]]), /'=teste/);
  assert.deepEqual(select([["Árvore"],["Lago"]],"arvo"),[["Árvore"]]);
  assert.throws(()=>run(""));
});
test("caixa de e-mail e revisão independente",()=>{
  const r=run();
  assert.equal(r.metrics["E-mails repetidos"],2);
  assert.equal(run(undefined,{email:"Exato"}).metrics.Prontos,3);
  assert.equal(r.metrics.Rejeitar,1);
  assert.doesNotMatch(JSON.stringify(r),/example\.org/);
});
test("máscaras, controles e campos longos",()=>{
  const r=run(JSON.stringify([{name:"A",email:"a@x",phone:"1234-5678"},{name:"B\tC",email:"b@x",phone:"12345678"}]));
  assert.equal(r.metrics.Revisar,1);
  assert.match(r.rows[1][6],/controle/);
  assert.equal(run("x".repeat(161)+";a@x;12345678").metrics.Rejeitar,1);
  assert.throws(()=>run("a;b"));
});
