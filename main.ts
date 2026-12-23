import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [node] = readdirSync('/input/'), value = line => line.split('\t') [1].replace(/\d+/g, value => value.padStart (90, 0));
writeFileSync('/output/' + node.slice(0, -2) + 'out', readFileSync('/input/' + node, 'utf8').split('\n').slice(0, -1).sort((a, b) =>(value(a) > value(b))-(value(a) < value(b))).join('\n') + '\n')