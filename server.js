'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID, timingSafeEqual } = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const dir = process.env.DATA_DIR || path.join(__dirname, 'data');
fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(path.join(dir, 'levaz.sqlite'));
db.exec('PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
db.exec('CREATE TABLE IF NOT EXISTS schema_migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)');
const migrations = [
  [1, `
    CREATE TABLE users (id TEXT PRIMARY KEY, name TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE locations (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), name TEXT NOT NULL, address TEXT, lat REAL NOT NULL CHECK(lat BETWEEN -90 AND 90), lng REAL NOT NULL CHECK(lng BETWEEN -180 AND 180));
    CREATE TABLE stores (id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT, photo TEXT, phone TEXT, lat REAL, lng REAL);
    CREATE TABLE products (id TEXT PRIMARY KEY, store_id TEXT NOT NULL REFERENCES stores(id), name TEXT NOT NULL, price_cents INTEGER NOT NULL CHECK(price_cents>=0), description TEXT);
    CREATE TABLE orders (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), type TEXT NOT NULL CHECK(type IN ('Coleta','Entrega','Troca')), item TEXT NOT NULL, origin_id TEXT NOT NULL REFERENCES locations(id), destination_id TEXT NOT NULL REFERENCES locations(id), third_id TEXT REFERENCES locations(id), vehicle TEXT NOT NULL CHECK(vehicle IN ('moto','carro','van')), status TEXT NOT NULL DEFAULT 'pendente', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE store_ratings (user_id TEXT REFERENCES users(id), store_id TEXT REFERENCES stores(id), stars INTEGER NOT NULL CHECK(stars BETWEEN 1 AND 5), PRIMARY KEY(user_id,store_id));
    CREATE TABLE store_preferences (user_id TEXT REFERENCES users(id), store_id TEXT REFERENCES stores(id), liked INTEGER NOT NULL DEFAULT 0 CHECK(liked IN (0,1)), favorite INTEGER NOT NULL DEFAULT 0 CHECK(favorite IN (0,1)), PRIMARY KEY(user_id,store_id));
    CREATE INDEX orders_user_idx ON orders(user_id,created_at);
  `],
  [2, `
    CREATE TABLE core_metadata (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE core_commands (tenant_id TEXT NOT NULL, command_id TEXT NOT NULL, actor_id TEXT NOT NULL, installation_id TEXT NOT NULL, envelope TEXT NOT NULL, outcome TEXT NOT NULL, PRIMARY KEY(tenant_id,command_id));
    CREATE TABLE core_events (sequence INTEGER PRIMARY KEY AUTOINCREMENT, tenant_id TEXT NOT NULL, event_id TEXT NOT NULL, command_id TEXT NOT NULL, module TEXT NOT NULL, entity_id TEXT NOT NULL, entity_version INTEGER NOT NULL CHECK(entity_version>0), envelope TEXT NOT NULL, UNIQUE(tenant_id,event_id), UNIQUE(tenant_id,module,entity_id,entity_version));
    CREATE TABLE core_projections (tenant_id TEXT NOT NULL, module TEXT NOT NULL, entity_id TEXT NOT NULL, version INTEGER NOT NULL CHECK(version>0), value TEXT NOT NULL, PRIMARY KEY(tenant_id,module,entity_id));
    CREATE INDEX core_events_tenant_sequence ON core_events(tenant_id,sequence);
  `]
];
for (const [version, sql] of migrations) {
  db.exec('BEGIN IMMEDIATE');
  try {
    if (!db.prepare('SELECT 1 FROM schema_migrations WHERE version=?').get(version)) {
      db.exec(sql);
      db.prepare('INSERT INTO schema_migrations(version) VALUES (?)').run(version);
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
}
// Core authority is persistent across restarts. Copy this metadata with database migrations.
db.prepare("INSERT OR IGNORE INTO core_metadata(key,value) VALUES ('serverId',?)").run(randomUUID());
const coreServerId=db.prepare("SELECT value FROM core_metadata WHERE key='serverId'").get().value;
const token = process.env.LEVAZ_API_TOKEN || '';
function authorized(req) {
  if (!token) return false;
  const a = Buffer.from(req.headers.authorization || '');
  const b = Buffer.from('Bearer ' + token);
  return a.length === b.length && timingSafeEqual(a,b);
}
function send(res, status, data) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  res.end(JSON.stringify(data));
}
function fail(status,message) { throw Object.assign(new Error(message),{status}); }
async function body(req) {
  let size=0; const chunks=[];
  for await(const chunk of req) { size+=chunk.length; if(size>65536) fail(413,'Corpo muito grande'); chunks.push(chunk); }
  try { const v=JSON.parse(Buffer.concat(chunks).toString()); if(!v || typeof v!=='object'||Array.isArray(v)) throw Error(); return v; }
  catch { fail(400,'JSON inválido'); }
}
function str(v,max=250) { if(typeof v!=='string'||!v.trim()||v.length>max) fail(400,'Campo textual inválido'); return v.trim(); }
function optional(v,max=500) { return v==null||v===''?null:str(v,max); }
function coord(v,max) { if(typeof v!=='number'||!Number.isFinite(v)||Math.abs(v)>max) fail(400,'Coordenada inválida'); return v; }
function exists(table,id) { if(!db.prepare('SELECT 1 FROM '+table+' WHERE id=?').get(id)) fail(404,'Registro não encontrado'); }
const server=http.createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  try {
    const url=new URL(req.url,'http://localhost');
    const p=url.pathname, m=req.method;
    if(m==='GET' && (p==='/'||p==='/index.html')) {
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});
      return res.end(fs.readFileSync(path.join(__dirname,'index.html')));
    }
    if(m==='GET'&&p==='/api/health') return send(res,200,{status:'ok',database:'sqlite',migration:db.prepare('SELECT MAX(version) AS version FROM schema_migrations').get().version});
    // Core is intentionally fail-closed until user authentication and domain handlers exist.
    if(m==='GET'&&p==='/api/core/health') return send(res,200,{status:'initializing',serverId:coreServerId,protocolVersions:[1],ready:false});
    if(p.startsWith('/api/core/')||p.startsWith('/api/auth/')) return send(res,503,{error:'Levaz Core ainda não habilitado'});
    if(!p.startsWith('/api/')) return send(res,404,{error:'Não encontrado'});
    if(!authorized(req)) return send(res,401,{error:'Token de API necessário'});
    const lists={'/api/users':'users','/api/locations':'locations','/api/stores':'stores','/api/products':'products','/api/orders':'orders','/api/ratings':'store_ratings','/api/preferences':'store_preferences'};
    if(m==='GET'&&lists[p]) return send(res,200,db.prepare('SELECT * FROM '+lists[p]+' LIMIT 500').all());
    if(m!=='POST'||!lists[p]) return send(res,404,{error:'Rota não encontrada'});
    const b=await body(req), id=randomUUID();
    if(p==='/api/users') db.prepare('INSERT INTO users(id,name) VALUES (?,?)').run(id,str(b.name));
    else if(p==='/api/locations') {
      exists('users',str(b.user_id));
      db.prepare('INSERT INTO locations(id,user_id,name,address,lat,lng) VALUES (?,?,?,?,?,?)').run(id,b.user_id,str(b.name),optional(b.address),coord(b.lat,90),coord(b.lng,180));
    } else if(p==='/api/stores') {
      db.prepare('INSERT INTO stores(id,name,category,photo,phone,lat,lng) VALUES (?,?,?,?,?,?,?)').run(id,str(b.name),optional(b.category),optional(b.photo,2000),optional(b.phone,30),coord(b.lat,90),coord(b.lng,180));
    } else if(p==='/api/products') {
      exists('stores',str(b.store_id));
      if(!Number.isSafeInteger(b.price_cents)||b.price_cents<0) fail(400,'Preço inválido');
      db.prepare('INSERT INTO products(id,store_id,name,price_cents,description) VALUES (?,?,?,?,?)').run(id,b.store_id,str(b.name),b.price_cents,optional(b.description,2000));
    } else if(p==='/api/orders') {
      exists('users',str(b.user_id));
      if(!['Coleta','Entrega','Troca'].includes(b.type)||!['moto','carro','van'].includes(b.vehicle)) fail(400,'Tipo ou veículo inválido');
      for(const loc of [b.origin_id,b.destination_id,...(b.third_id?[b.third_id]:[])]) {
        if(!db.prepare('SELECT 1 FROM locations WHERE id=? AND user_id=?').get(str(loc),b.user_id)) fail(400,'Local inválido para o usuário');
      }
      db.prepare('INSERT INTO orders(id,user_id,type,item,origin_id,destination_id,third_id,vehicle) VALUES (?,?,?,?,?,?,?,?)').run(id,b.user_id,b.type,str(b.item,2000),b.origin_id,b.destination_id,b.third_id||null,b.vehicle);
    } else {
      exists('users',str(b.user_id)); exists('stores',str(b.store_id));
      if(p==='/api/ratings') {
        if(!Number.isInteger(b.stars)||b.stars<1||b.stars>5) fail(400,'Avaliação inválida');
        db.prepare('INSERT INTO store_ratings VALUES (?,?,?) ON CONFLICT(user_id,store_id) DO UPDATE SET stars=excluded.stars').run(b.user_id,b.store_id,b.stars);
      } else {
        if(typeof b.liked!=='boolean'||typeof b.favorite!=='boolean') fail(400,'Preferências inválidas');
        db.prepare('INSERT INTO store_preferences VALUES (?,?,?,?) ON CONFLICT(user_id,store_id) DO UPDATE SET liked=excluded.liked,favorite=excluded.favorite').run(b.user_id,b.store_id,Number(b.liked),Number(b.favorite));
      }
      return send(res,200,{ok:true});
    }
    return send(res,201,{id});
  } catch(e) {
    if(!e.status) console.error(e.message);
    if(!res.headersSent) send(res,e.status||500,{error:e.status?e.message:'Erro interno'});
    else res.end();
  }
});
const port=Number(process.env.PORT||3000);
server.listen(port,process.env.HOST||'127.0.0.1',()=>console.log('Levaz ativo na porta '+port));
if(!token) console.warn('LEVAZ_API_TOKEN ausente: APIs privadas desativadas.');
for(const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>server.close(()=>{db.close();process.exit(0);}));
