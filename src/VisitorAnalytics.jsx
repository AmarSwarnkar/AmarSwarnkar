import React,{useEffect,useState} from 'react';
const ANALYTICS_ENDPOINT = 'https://portfolio-visitor-analytics.amarswarnkar007.workers.dev'; // Set to the deployed Cloudflare Worker URL after setup.
function getVisitorId(){const key='as_portfolio_visitor_id';let id=localStorage.getItem(key);if(!id){id=crypto.randomUUID();localStorage.setItem(key,id);}return id;}
export default function VisitorAnalytics(){
 const [choice,setChoice]=useState(()=>localStorage.getItem('as_analytics_consent')||'');
 useEffect(()=>{if(choice!=='accepted'||!ANALYTICS_ENDPOINT)return;
 const payload={event:'page_view',visitorId:getVisitorId(),page:location.pathname+location.search,referrer:document.referrer||'direct',language:navigator.language||'',timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||'',screen:screen.width+'x'+screen.height,viewport:innerWidth+'x'+innerHeight,userAgent:navigator.userAgent,platform:navigator.platform||'',timestamp:new Date().toISOString()};
 fetch(ANALYTICS_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true,mode:'cors'}).catch(()=>{});
 },[choice]);
 function select(value){localStorage.setItem('as_analytics_consent',value);setChoice(value);}
 if(choice)return null;
 return <aside className="analytics-consent" aria-label="Visitor analytics consent"><div className="analytics-consent-copy"><strong>Privacy & visitor analytics</strong><p>If you agree, this portfolio records your IP address, approximate network location (city/region/country), browser/device details, visited page, referral source and visit time in a private Google Sheet. IP-based location can be inaccurate. This does not identify you by name, and no keystrokes, passwords or form contents are collected. You can decline without affecting site access.</p><a href="/AmarSwarnkar/privacy.html" target="_blank" rel="noreferrer">Read the privacy notice</a></div><div className="analytics-consent-actions"><button type="button" onClick={()=>select('rejected')}>Decline</button><button type="button" className="accept" onClick={()=>select('accepted')}>Agree & continue</button></div></aside>;
}
