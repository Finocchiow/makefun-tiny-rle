import{readdirSync as r,readFileSync as f,writeFileSync as w}from"fs"
let n=r("/input")[0]
w(`/output/${n.slice(0,-2)}out`,`${f("/input/"+n)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:""))