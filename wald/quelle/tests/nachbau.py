# Nachbau von Firebase-Anmeldung und Datenbank mit denselben Regeln wie bei „Abwehr“. Nur zum Testen, nie gegen die echte Datenbank testen.
# Aufruf: python3 nachbau.py <Ordner mit index.html> [Port]      Passwort der Lehrkraft: geheim
import json,os,re,sys,itertools,threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from urllib.parse import urlparse,parse_qs
DB={};N=itertools.count(1);TOK={'T-lehrer':'LEHRER'};L=threading.Lock();Z={'n':0,'b':0}
def sauber(v):   # wie Firebase: leere Objekte und null verschwinden, dichte Zahlenschlüssel werden zur Liste
    if isinstance(v,list): v={str(i):x for i,x in enumerate(v)}
    if isinstance(v,dict):
        d={k:s for k,s in ((str(k),sauber(x)) for k,x in v.items()) if s is not None}
        return d or None
    return v
def raus(v):
    if isinstance(v,dict):
        if v and all(re.fullmatch(r'\d+',k) for k in v):
            m=max(int(k) for k in v)
            if m<2*len(v): return [raus(v.get(str(i))) for i in range(m+1)]
        return {k:raus(x) for k,x in v.items()}
    return v
def hol(p):
    c=DB
    for k in p:
        if not isinstance(c,dict) or k not in c: return None
        c=c[k]
    return c
def setz(p,v):
    c=DB
    for k in p[:-1]:
        if not isinstance(c.get(k),dict): c[k]={}
        c=c[k]
    if v is None: c.pop(p[-1],None)
    else: c[p[-1]]=v
def darf(uid,m,p,b):
    if not uid: return False
    if uid=='LEHRER': return p[:1]==['rooms']
    if len(p)==3 and p[0]=='rooms' and p[2]=='meta' and m=='GET': return True
    if len(p)==4 and p[0]=='rooms' and p[2]=='players' and p[3]==uid and m=='PUT':
        if hol(['rooms',p[1],'meta']) is None: return False
        return isinstance(b,dict) and isinstance(b.get('name'),str) and len(b['name'])<=16 and isinstance(b.get('score'),(int,float)) and not isinstance(b.get('score'),bool) and b['score']<=100000
    return False
class H(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def send(self,c,o):
        b=json.dumps(o).encode();Z['n']+=1;Z['b']+=len(b);self.send_response(c);self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b)
    def koerper(self): n=int(self.headers.get('Content-Length') or 0);return self.rfile.read(n).decode() if n else ''
    def api(self,m):
        u=urlparse(self.path);q=parse_qs(u.query)
        if u.path=='/config.js':
            b=('window.WALD_CONFIG={db:location.origin+"/db",apiKey:"x",authBase:location.origin+"/auth",tokenUrl:location.origin+"/token"};').encode();self.send_response(200);self.send_header('Content-Type','text/javascript');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b);return 1
        if u.path=='/zaehler': self.send(200,dict(Z));return 1
        if u.path.startswith('/auth/accounts:signUp'):
            i='u%d'%next(N);TOK['A-'+i]=i;self.send(200,{'idToken':'A-'+i,'refreshToken':'R-'+i,'localId':i,'expiresIn':'3600'});return 1
        if u.path.startswith('/auth/accounts:signInWithPassword'):
            d=json.loads(self.koerper() or '{}')
            if d.get('password')!='geheim': self.send(400,{'error':{'message':'INVALID_LOGIN_CREDENTIALS'}});return 1
            self.send(200,{'idToken':'T-lehrer','refreshToken':'R-T','localId':'LEHRER','expiresIn':'3600'});return 1
        if u.path.startswith('/token'): self.send(400,{'error':{'message':'TOKEN_EXPIRED'}});return 1
        if u.path.startswith('/db/') or u.path=='/db.json':
            p=[x for x in re.sub(r'\.json$','',u.path[3:]).split('/') if x];uid=TOK.get((q.get('auth') or [''])[0]);r=self.koerper();b=json.loads(r) if r else None
            with L:
                if not darf(uid,m,p,b): self.send(401,{'error':'Permission denied'});return 1
                if m=='GET':
                    v=hol(p)
                    if v is not None and 'shallow' in q and isinstance(v,dict): v={k:True for k in v}
                    self.send(200,raus(v));return 1
                setz(p,sauber(b) if m=='PUT' else None);self.send(200,b if m=='PUT' else None);return 1
        return None
    def do_GET(self):
        if self.api('GET') is None: super().do_GET()
    def do_POST(self): self.api('POST')
    def do_PUT(self): self.api('PUT')
    def do_DELETE(self): self.api('DELETE')
if __name__=='__main__':
    os.chdir(sys.argv[1] if len(sys.argv)>1 else '../..');ThreadingHTTPServer(('127.0.0.1',int(sys.argv[2]) if len(sys.argv)>2 else 8766),H).serve_forever()
