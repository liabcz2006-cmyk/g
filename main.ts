f=require('fs'),[n]=f.readdirSync(i='/input/')
k=s=>s.split(/	|\n/)[1].replace(/\d+/g,x=>x.padStart(99,0))
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(''+f.readFileSync(i+n)).match(/.*\n/g).sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join``)
