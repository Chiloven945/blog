from itertools import permutations, islice
import subprocess
from time import perf_counter

def declarations():
    words = 'inline static thread_local constinit const unsigned long long'.split()
    for word_list in (words+['int'], words):
        for p in permutations(range(len(word_list))):
            if p.index(6) > p.index(7):
                continue
            prefix=' '.join(word_list[i] for i in p)
            for init in (' = 1', '(1)', '{1}', ' = {1}'):
                yield prefix+' shit'+init+';'

start=perf_counter()
lines=declarations()
count=0
while batch:=list(islice(lines, 10080)):
    unit=''.join(f'namespace N{i} {{ {line} }}\n' for i,line in enumerate(batch))
    subprocess.run(['g++','-std=c++23','-pedantic-errors','-fsyntax-only','-fmax-errors=2','-x','c++','-'],input=unit,text=True,check=True)
    count+=len(batch)
    if count % 100800==0:
        print(count, round(perf_counter()-start,2),flush=True)
print('PASS',count,flush=True)
