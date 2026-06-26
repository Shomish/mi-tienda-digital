// ═══════════════════════════════════════════════════════════
//  Mi Negocio Digital · js/app.js
//  Motor de sincronización con JSONBin.io
// ═══════════════════════════════════════════════════════════

var CLOUD = {
  BIN_ID  : '6a3df3e5f5f4af5e293246cb',
  API_KEY : '$2a$10$hrVwkRbkSfIQcswc1B72fO8t.bypCDGptdRihbmil2n8OPOpvlWwi',
  BASE_URL: 'https://api.jsonbin.io/v3/b'
};

// ── LEER PRODUCTOS DESDE LA NUBE ──────────────────────────
function pullProductos(callback){
  fetch(CLOUD.BASE_URL + '/' + CLOUD.BIN_ID + '/latest', {
    method : 'GET',
    headers: {
      'X-Master-Key': CLOUD.API_KEY,
      'X-Bin-Meta'  : 'false'
    }
  })
  .then(function(r){ return r.json(); })
  .then(function(data){
    var prods = (data && data.productos) ? data.productos : [];
    localStorage.setItem('mnd_productos', JSON.stringify(prods));
    if(callback) callback(prods);
  })
  .catch(function(err){
    console.warn('Sin conexión, usando caché local:', err);
    var prods = JSON.parse(localStorage.getItem('mnd_productos') || '[]');
    if(callback) callback(prods);
  });
}

// ── GUARDAR PRODUCTOS EN LA NUBE ──────────────────────────
function pushProductos(productos, callback){
  fetch(CLOUD.BASE_URL + '/' + CLOUD.BIN_ID + '/latest', {
    method : 'GET',
    headers: {
      'X-Master-Key': CLOUD.API_KEY,
      'X-Bin-Meta'  : 'false'
    }
  })
  .then(function(r){ return r.json(); })
  .then(function(dataActual){
    var payload = Object.assign({}, dataActual, { productos: productos });
    return fetch(CLOUD.BASE_URL + '/' + CLOUD.BIN_ID, {
      method : 'PUT',
      headers: {
        'X-Master-Key': CLOUD.API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
  })
  .then(function(r){ return r.json(); })
  .then(function(){
    localStorage.setItem('mnd_productos', JSON.stringify(productos));
    if(callback) callback(true);
  })
  .catch(function(err){
    console.error('Error al guardar en nube:', err);
    localStorage.setItem('mnd_productos', JSON.stringify(productos));
    if(callback) callback(false);
  });
}

// ── OBTENER PRODUCTOS (caché local síncrono) ──────────────
function obtenerProductos(){
  return JSON.parse(localStorage.getItem('mnd_productos') || '[]');
}

// ── VENTAS (solo local) ───────────────────────────────────

function obtenerVentas(){
  return JSON.parse(localStorage.getItem('mnd_ventas') || '[]');
}

function guardarVenta(venta){
  var lista = obtenerVentas();
  lista.push(venta);
  localStorage.setItem('mnd_ventas', JSON.stringify(lista));
}

function eliminarVenta(id){
  var lista = obtenerVentas().filter(function(v){ return v.id !== id; });
  localStorage.setItem('mnd_ventas', JSON.stringify(lista));
}

function limpiarVentas(){
  localStorage.setItem('mnd_ventas', '[]');
}

function calcularTotales(){
  var ventas   = obtenerVentas();
  var hoy      = new Date().toDateString();
  var hoyV     = ventas.filter(function(v){ return new Date(v.fecha).toDateString() === hoy; });
  var ingresos = hoyV.reduce(function(s, v){ return s + v.total; }, 0);
  return { totalVentas: hoyV.length, totalIngresos: ingresos };
}