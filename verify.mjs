import {POST,GET,PATCH} from './app/api/orders/route.js'
import assert from 'node:assert/strict'
process.env.ADMIN_TOKEN=crypto.randomUUID();process.env.ORDER_DB=':memory:'
const call=async(fn,data,auth=false,url='')=>{
const req=new Request('https://workshop.example/api/orders'+url,{method:fn.name,headers:{'content-type':'application/json',Authorization:auth?'Bearer '+process.env.ADMIN_TOKEN:''},body:JSON.stringify(data)})
const res=await fn(req);return [res.status,await res.json()]}
const input={name:'QA',phone:'9000000000',visit:'2030-02-18',slot:'1 PM',car:'Test',cart:{101:1,7:2},token:crypto.randomUUID()}
const [code,first]=await call(POST,input)
assert.equal(code,201);assert.equal(first.status,'Pending')
assert.equal((await call(POST,input))[1].no,first.no)
assert.equal((await call(GET))[0],403)
assert.equal((await call(PATCH,{id:1,status:'Confirmed'}))[0],403)
await call(POST,{...input,token:crypto.randomUUID()})
const rows=(await call(GET,undefined,true))[1]
assert.equal(rows.length,2)
assert.equal((await call(PATCH,{id:1,status:'Confirmed'},true))[0],200)
assert.equal((await call(PATCH,{id:rows[0].id,status:'Confirmed'},true))[0],409)
assert.equal((await call(POST,{...input,token:crypto.randomUUID()}))[0],409)
assert.deepEqual((await call(GET,undefined,false,'?date='+input.visit))[1],['1 PM'])
assert.equal((await call(POST,{lookup:first.no,phone:input.phone}))[1].status,'Confirmed')
assert.equal((await call(POST,{lookup:first.no,phone:'9000000001'}))[0],404)
assert.equal((await call(PATCH,{id:1,status:'Cancelled'},true))[0],200)
assert.deepEqual((await call(GET,undefined,false,'?date='+input.visit))[1],[])
assert.equal((await call(PATCH,{id:rows[0].id,status:'Confirmed'},true))[0],200)
assert.equal((await call(PATCH,{id:rows[0].id,status:'Completed'},true))[0],200)
console.log('booking checks passed')
