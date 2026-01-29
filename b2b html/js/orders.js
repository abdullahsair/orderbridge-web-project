// Orders utility: ID generation, storage, merge with seed data, ETA, stages
(function(){
  const KEY = 'orders';
  const STAGES = ['Placed','Processing','Shipped','Out for Delivery','Delivered'];
  function getLocal(){ return JSON.parse(localStorage.getItem(KEY)||'[]'); }
  function setLocal(list){ localStorage.setItem(KEY, JSON.stringify(list)); }
  function generateOrderId(){
    const existing = new Set(getLocal().map(o=>o.id));
    let id; let tries=0;
    do { id = 'ORD-' + Math.floor(1000 + Math.random()*9000); tries++; } while(existing.has(id) && tries < 50);
    return id;
  }
  function saveOrder(order){
    const list = getLocal();
    list.unshift(order);
    setLocal(list);
  }
  async function getSeed(){
    try{ const r = await fetch('data/orders.json'); return await r.json(); }catch{ return []; }
  }
  async function getAllOrders(){
    const [seed, local] = await Promise.all([getSeed(), Promise.resolve(getLocal())]);
    return [...local, ...seed];
  }
  function estimateETA(dateISO){
    const d = new Date(dateISO);
    const eta = new Date(d.getTime() + 5*24*60*60*1000);
    return eta.toISOString().slice(0,10);
  }
  function nextStatus(current){
    const i = STAGES.indexOf(current);
    return i>=0 && i<STAGES.length-1 ? STAGES[i+1] : current;
  }
  window.OrdersUtil = { KEY, STAGES, getLocal, setLocal, generateOrderId, saveOrder, getSeed, getAllOrders, estimateETA, nextStatus };
})();
