import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {courthouses,courthouseTrip,directionsUrl,stationAddress} from './courthouse-routes.js';
import {buildRouteGraph,planRoute} from './route-planner.js';

const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),'utf8'));
const graph=buildRouteGraph([...read('./data/rail-network.json').lines,...read('./data/metrobus.json').lines]);

test('catalog has distinct physical addresses with official source links',()=>{
 assert.equal(new Set(courthouses.map(c=>c.id)).size,courthouses.length);
 assert.equal(new Set(courthouses.map(c=>c.address)).size,courthouses.length);
 for(const court of courthouses){
  const source=new URL(court.source);
  assert.equal(source.protocol,'https:');
  assert.ok(source.hostname.endsWith('.adalet.gov.tr'));
  if(court.station)assert.ok(graph.places.some(p=>p.name===court.station||p.members.some(m=>m.name===court.station)),court.station);
 }
});
test('Çağlayan to Bakırköy and its annex gives network routes in both directions',()=>{
 for(const id of ['bakirkoy','bahcelievler']){
  const trip=courthouseTrip('caglayan',id);
  for(const [a,b] of [[trip.from,trip.to],[trip.to,trip.from]]){
   const route=planRoute(graph,a.station,b.station);
   assert.ok(route?.legs.length);
   assert.equal(route.transfers,0);
  }
 }
});
test('fallback preserves building addresses and offers no invented station',()=>{
 const trip=courthouseTrip('adalar','bakirkoy');
 assert.equal(trip.from.station,undefined);
 const query=new URL(trip.external).searchParams;
 assert.equal(query.get('origin'),trip.from.address);
 assert.equal(query.get('destination'),trip.to.address);
 assert.equal(query.get('travelmode'),'transit');
 assert.equal(new URL(directionsUrl(stationAddress(trip.to.station),trip.to.address,'walking')).searchParams.get('travelmode'),'walking');
 for(const pair of [['adalar','adalar'],['missing','bakirkoy'],['','']]) assert.equal(courthouseTrip(...pair),null);
});
