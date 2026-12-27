// Núcleo independente para uso local no navegador ou Node.js.
"use strict";
const laboratorio = (() => {
  const spec = {
    "id": "clientes",
    "example": "Ana Teste;ana@example.org;+55 (00) 00000-0001\nBia Exemplo;bia@example.org;0000-0002\nCaio Exemplo; ANA@example.org ;0000-0003\nTeste X;sem-arroba;0000",
    "params": [
      [
        "min",
        "Mínimo de dígitos",
        8,
        1,
        40,
        1
      ],
      [
        "email",
        "Comparar e-mails",
        "Ignorar caixa",
        [
          "Ignorar caixa",
          "Exato"
        ]
      ],
      [
        "mode",
        "Telefones repetidos",
        "Alertar",
        [
          "Alertar",
          "Permitir"
        ]
      ]
    ],
    "measure": 2,
    "max": 200000
  };
  function check(ok, message) {
    if (!ok) throw new Error(message);
  }
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const sum = list => list.reduce((n,x) => n+x, 0);
  const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function number(x, min=-1e9, max=1e9, integer=false) {
    const text=String(x).trim().replace(",",".");
    const n=Number(text);
    check(/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text) && n>=min && n<=max && (!integer || Number.isInteger(n)),
      "Informe "+(integer?"um inteiro":"um número")+" de "+min+" a "+max+".");
    return n;
  }
  function lines(input, limit=500) {
    const rows=input.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    check(rows.length && rows.length<=limit, "Informe de 1 a "+limit+" linhas não vazias.");
    return rows;
  }

  function compute(input, p) {
    const inputText=input;
    if(!/^[\[{]/.test(input)) input=JSON.stringify(lines(inputText).map((line,i)=>{
      const parts=line.split(";");
      check(parts.length===3,"Confira os campos na linha "+(i+1)+".");
      return {name:parts[0],email:parts[1],phone:parts[2]};
    }));

    let data;
    try { data=JSON.parse(input); } catch { throw Error("JSON inválido. Confira as aspas e vírgulas."); }
    const object=x=>x!==null && typeof x==="object" && !Array.isArray(x);

    const records=Array.isArray(data)?data:[data];
    check(records.length && records.length<=500 && records.every(object),"Use de 1 a 500 objetos JSON.");
    const counts=list=>{
      const map=new Map();
      for(const v of list) if(v) map.set(v,(map.get(v)||0)+1);
      return map;
    };

    const prepared=records.map(row=>{
      const errors=[], alerts=[];
      let trimmed=0;
      function field(key,limit) {
        const raw=row[key];
        if(typeof raw!=="string"||!raw.trim()) {errors.push(key+" ausente");return "";}
        const value=raw.trim();
        if(value!==raw) trimmed++;
        if(value.length>limit) errors.push(key+" longo");
        if(/[\x00-\x1f\x7f-\x9f]/.test(value)) errors.push(key+" controle");
        return value;
      }
      field("name",160);
      const email=field("email",254), phone=field("phone",40);
      const digits=phone.replace(/\D/g,"");
      const validMail=/^[^\s@]+@[^\s@]+$/.test(email);
      const validPhone=/^\+?[0-9(). /-]+$/.test(phone)&&!!digits;
      if(email&&!validMail) errors.push("E-mail inválido");
      if(phone&&!validPhone) errors.push("Telefone inválido");
      else if(validPhone&&digits.length<p.min) alerts.push("Poucos dígitos");
      const key=p.email==="Exato"?email:email.toLowerCase();
      return {errors,alerts,trimmed,key:validMail?key:"",digits:validPhone?digits:"",prefix:phone.startsWith("+")};
    });
    const mails=counts(prepared.map(x=>x.key)), numbers=counts(prepared.map(x=>x.digits));
    let repeated=0,international=0;
    const rows=prepared.map(({errors,alerts,trimmed,key,digits,prefix},i)=>{
      if(mails.get(key)>1) {alerts.push("E-mail repetido");repeated++;}
      if(numbers.get(digits)>1&&p.mode==="Alertar") alerts.push("Telefone compartilhado");
      if(prefix&&digits) international++;
      return [i+1,errors.length?"Rejeitar":alerts.length?"Revisar":"OK",errors.length+alerts.length,
        trimmed,digits.length,prefix?"Sim":"Não",errors.join(", ")||"—",alerts.join(", ")||"—"];
    });
    const status=name=>rows.filter(x=>x[1]===name).length;
    return {metrics:{"Prontos":status("OK"),"Revisar":status("Revisar"),"Rejeitar":status("Rejeitar"),
      "E-mails repetidos":repeated,"Com prefixo +":international,"Campos aparados":sum(rows.map(x=>x[3]))},
      cols:["Posição","Ação","Ocorrências","Aparados","Dígitos","Prefixo +","Erros","Alertas"],rows,
      note:"Erros são falhas de formato. Alertas indicam possíveis duplicidades ou números curtos. A comparação de telefone considera apenas dígitos."};
  }

  function run(input=spec.example, options={}) {
    check(typeof input==="string" && input.trim().length>0 && input.length<=spec.max,
      "Informe dados de entrada dentro do limite indicado.");
    const p={};
    for (const [key,label,value,lo,hi,step] of spec.params) {
      const raw=options[key] ?? value;
      if (Array.isArray(lo)) {
        check(lo.includes(raw),"Escolha uma opção para "+label+".");
        p[key]=raw;
      } else if (typeof value==="number") {
        p[key]=number(raw,lo,hi,step===1);
      } else {
        p[key]=String(raw).trim();
        check(p[key].length<=100,"Reduza o campo "+label+".");
      }
    }
    const output=compute(input.trim(),p);
    check(output.rows.length && output.rows.length<=5000,"A análise deve produzir de 1 a 5000 linhas.");
    check(output.rows.every(row=>row.length===output.cols.length),"A tabela tem dimensões inconsistentes.");
    check([...Object.values(output.metrics), ...output.rows.flat()].every(v=>typeof v!=="number" || Number.isFinite(v)),
      "Os valores ultrapassaram a precisão disponível.");
    return output;
  }
  function csv(cols,rows) {
    const cell=v=>{
      let s=String(v);
      if(typeof v==="string" && /^[\s\uFEFF]*[=+@-]/u.test(s)) s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    };
    return "\uFEFF"+[cols,...rows].map(row=>row.map(cell).join(";")).join("\r\n");
  }
  function select(rows,term="",column=-1,direction=1) {
    const wanted=fold(term.trim());
    const filtered=rows.filter(row=>row.some(value=>fold(value).includes(wanted)));
    if(column>=0) filtered.sort((a,b)=>direction * (typeof a[column]==="number" && typeof b[column]==="number"
      ? a[column]-b[column] : String(a[column]).localeCompare(String(b[column]),"pt-BR",{numeric:true})));
    return filtered;
  }
  return {spec,run,csv,select};
})();
if (typeof module !== "undefined") module.exports=laboratorio;
