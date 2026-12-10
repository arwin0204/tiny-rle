f=require('fs'),i=f.readdirSync('/input')[0],s=(f.readFileSync('/input/'+i)+'').replace(/^.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]);
f.writeFileSync('/output/'+i.replace('in','out'),s)