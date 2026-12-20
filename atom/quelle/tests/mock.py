# Nachbau von Firebase-Anmeldung und Datenbank mit denselben Regeln wie in der README von "Abwehr". Nur zum Testen.
import json,os,re,itertools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from urllib.parse import urlparse,parse_qs
DB={};N=itertools.count(1);TOK={'T-teacher':'TEACH'}
def node(path,create=False):
    cur=DB
    for k in path[:-1]:
        if k not in cur or not isinstance(cur[k],dict):
            if not create: return None,None
            cur[k]={}
        cur=cur[k]
    return cur,(path[-1] if path else None)
def get(path):
    cur=DB
    for k in path:
        if not isinstance(cur,dict) or k not in cur: return None
        cur=cur[k]
    return cur
def allowed(uid,method,path,body):
    if not uid: return False
    if uid=='TEACH': return path[:1]==['rooms']
    if len(path)==3 and path[0]=='rooms' and path[2]=='meta' and method=='GET': return True
    if len(path)==4 and path[0]=='rooms' and path[2]=='players' and path[3]==uid and method=='PUT':
        if get(['rooms',path[1],'meta']) is None: return False
        return isinstance(body,dict) and isinstance(body.get('name'),str) and len(body['name'])<=16 and isinstance(body.get('score'),(int,float)) and not isinstance(body.get('score'),bool) and body['score']<=100000
    return False
class H(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def send(self,code,obj):
        b=json.dumps(obj).encode();self.send_response(code);self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b)
    def body(self):
        n=int(self.headers.get('Content-Length') or 0);return self.rfile.read(n).decode() if n else ''
    def api(self,method):
        u=urlparse(self.path);q=parse_qs(u.query)
        if u.path.startswith('/auth/accounts:signUp'):
            uid='u%d'%next(N);t='A-'+uid;TOK[t]=uid;return self.send(200,{'idToken':t,'refreshToken':'R-'+uid,'localId':uid,'expiresIn':'3600'})
        if u.path.startswith('/auth/accounts:signInWithPassword'):
            d=json.loads(self.body() or '{}')
            if d.get('password')!='geheim': return self.send(400,{'error':{'message':'INVALID_LOGIN_CREDENTIALS'}})
            return self.send(200,{'idToken':'T-teacher','refreshToken':'R-T','localId':'TEACH','expiresIn':'3600'})
        if u.path.startswith('/token'): return self.send(400,{'error':{'message':'TOKEN_EXPIRED'}})
        if u.path.startswith('/db/') or u.path=='/db.json':
            path=[p for p in re.sub(r'\.json$','',u.path[3:]).split('/') if p]
            uid=TOK.get((q.get('auth') or [''])[0]);raw=self.body();body=json.loads(raw) if raw else None
            if not allowed(uid,method,path,body): return self.send(401,{'error':'Permission denied'})
            if method=='GET':
                v=get(path)
                if v is not None and 'shallow' in q and isinstance(v,dict): v={k:True for k in v}
                return self.send(200,v)
            par,k=node(path,create=(method=='PUT'))
            if method=='PUT': par[k]=body;return self.send(200,body)
            if method=='DELETE':
                if par is not None and k in par: del par[k]
                return self.send(200,None)
        return None
    def do_GET(self):
        if self.api('GET') is None and not (self.path.startswith('/db') or self.path.startswith('/auth')): return super().do_GET()
    def do_POST(self): self.api('POST')
    def do_PUT(self): self.api('PUT')
    def do_DELETE(self): self.api('DELETE')
os.chdir('/home/claude/atomtest/site')
ThreadingHTTPServer(('127.0.0.1',8765),H).serve_forever()
