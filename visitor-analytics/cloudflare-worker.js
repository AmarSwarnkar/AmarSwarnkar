const ALLOWED_ORIGIN = "https://amarswarnkar.github.io";
export default { async fetch(request, env) {
 const origin=request.headers.get("Origin")||"";
 const cors={"Access-Control-Allow-Origin":ALLOWED_ORIGIN,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Vary":"Origin"};
 if(origin!==ALLOWED_ORIGIN)return new Response("Origin not allowed",{status:403});
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
 if(request.method!=="POST")return new Response("Method not allowed",{status:405,headers:cors});
 try{
  const data=await request.json();
  if(!data||data.event!=="page_view"||!data.visitorId)return new Response("Invalid event",{status:400,headers:cors});
  const cf=request.cf||{};
  const record={secret:env.SHEETS_SHARED_SECRET,event:"page_view",timestamp:data.timestamp||new Date().toISOString(),visitorId:String(data.visitorId).slice(0,80),ipAddress:request.headers.get("CF-Connecting-IP")||"",country:cf.country||"",region:cf.region||"",city:cf.city||"",timezone:cf.timezone||data.timezone||"",page:String(data.page||"").slice(0,500),referrer:String(data.referrer||"").slice(0,1000),language:String(data.language||"").slice(0,80),screen:String(data.screen||"").slice(0,40),viewport:String(data.viewport||"").slice(0,40),userAgent:String(data.userAgent||"").slice(0,1000),platform:String(data.platform||"").slice(0,100)};
  const response=await fetch(env.APPS_SCRIPT_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(record),redirect:"follow"});
  if(!response.ok)return new Response("Sheet endpoint failed",{status:502,headers:cors});
  return new Response("Recorded",{status:200,headers:cors});
 }catch(error){return new Response("Bad request",{status:400,headers:cors});}
}};
